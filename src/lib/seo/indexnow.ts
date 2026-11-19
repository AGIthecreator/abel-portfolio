import { SITE_URL } from "@/lib/seo/site";

/**
 * IndexNow — notificación opcional de URLs canónicas a buscadores participantes
 * (Bing, Yandex, Seznam, Naver, Yep, Amazonbot, etc. vía endpoint global).
 *
 * Documentación: https://www.indexnow.org/documentation
 *
 * Activación (fuera del repo de secretos):
 * 1. Generar clave (a-zA-Z0-9-, 8–128 chars) en Bing Webmaster o localmente.
 * 2. Publicar `public/{clave}.txt` con exactamente esa clave (UTF-8, sin HTML).
 * 3. Definir INDEXNOW_KEY en el entorno de despliegue / máquina local.
 * 4. Ejecutar `npm run seo:indexnow` tras publicar URLs nuevas o modificadas.
 *
 * No garantiza indexación. No bloquea build si no está configurado.
 * Evitar envíos masivos repetidos de las mismas URLs sin cambios reales.
 */
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

function getIndexNowKey(): string | undefined {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) return undefined;
  return key;
}

export function isIndexNowConfigured(): boolean {
  return Boolean(getIndexNowKey());
}

export function getIndexNowKeyLocation(): string | undefined {
  const key = getIndexNowKey();
  if (!key) return undefined;
  return `${SITE_URL}/${key}.txt`;
}

/** Notifica URLs canónicas absolutas del host SITE_URL. */
export async function notifyIndexNow(urls: string[]): Promise<{
  attempted: boolean;
  status?: number;
  accepted?: number;
  error?: string;
}> {
  const key = getIndexNowKey();
  if (!key) return { attempted: false };

  const host = new URL(SITE_URL).host;
  const canonical = [
    ...new Set(
      urls
        .map((url) => {
          try {
            const parsed = new URL(url, SITE_URL);
            if (parsed.origin !== SITE_URL) return null;
            parsed.hash = "";
            return parsed.toString().replace(/\/$/, "") || SITE_URL;
          } catch {
            return null;
          }
        })
        .filter((url): url is string => Boolean(url)),
    ),
  ];

  if (canonical.length === 0) {
    return { attempted: false, error: "no_canonical_urls" };
  }

  // Límite práctico: IndexNow acepta hasta 10.000 URLs/request; enviamos por lotes de 100.
  const batches: string[][] = [];
  for (let i = 0; i < canonical.length; i += 100) {
    batches.push(canonical.slice(i, i + 100));
  }

  try {
    let lastStatus = 0;
    for (const urlList of batches) {
      const response = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host,
          key,
          keyLocation: `${SITE_URL}/${key}.txt`,
          urlList,
        }),
        signal: AbortSignal.timeout(4000),
      });
      lastStatus = response.status;
      if (!response.ok && response.status !== 202) {
        return {
          attempted: true,
          status: response.status,
          accepted: urlList.length,
          error: `indexnow_http_${response.status}`,
        };
      }
    }
    return {
      attempted: true,
      status: lastStatus,
      accepted: canonical.length,
    };
  } catch (error) {
    return {
      attempted: true,
      error: error instanceof Error ? error.message : "indexnow_failed",
    };
  }
}

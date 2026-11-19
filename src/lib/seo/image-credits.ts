import { SITE_URL } from "@/lib/seo/site";

/**
 * Metadatos de autoría/crédito para imágenes (IPTC / schema ImageObject).
 * Rellenar solo con datos reales; no inventar autorías, GPS ni licencias.
 *
 * Flujo editorial:
 * 1. Completar ficha en `docs/seo/images/` (plantilla `_TEMPLATE.md`).
 * 2. Añadir la entrada aquí si los créditos deben salir en JSON-LD.
 * 3. Opcional: incrustar IPTC en el archivo binario con software de metadatos.
 *
 * Google Images puede usar IPTC embebido o structured data; si chocan,
 * prevalece el structured data (docs oficiales Image license metadata).
 */
export type ImageDigitalSourceType =
  | "trainedAlgorithmicMedia"
  | "compositeWithTrainedAlgorithmicMedia"
  | "algorithmicMedia"
  | "compositeSynthetic";

export type ImageCredit = {
  /** Ruta pública, p. ej. `/recursos/tareas.jpg` */
  src: string;
  creator?: string;
  credit?: string;
  copyrightNotice?: string;
  /** URL de página de derechos / licencia (Web Statement of Rights) */
  license?: string;
  /** URL donde se puede solicitar licencia */
  acquireLicensePage?: string;
  /** Solo si el origen algorítmico/IA se puede declarar con certeza */
  digitalSourceType?: ImageDigitalSourceType;
};

/** Catálogo: añadir entradas únicamente con derechos verificados. */
export const IMAGE_CREDITS: readonly ImageCredit[] = [];

export function getImageCredit(src: string): ImageCredit | undefined {
  const normalized = src.startsWith("http")
    ? new URL(src).pathname
    : src.startsWith("/")
      ? src
      : `/${src}`;
  return IMAGE_CREDITS.find((item) => item.src === normalized);
}

export function absoluteImageUrl(src: string): string {
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  return `${SITE_URL}${src.startsWith("/") ? src : `/${src}`}`;
}

/**
 * ImageObject schema.org a partir de ruta + créditos opcionales.
 * Seguro llamar sin créditos: solo emite url/caption.
 */
export function buildImageObject(
  src: string,
  options?: { caption?: string; credit?: ImageCredit },
): Record<string, unknown> {
  const credit = options?.credit ?? getImageCredit(src);
  const object: Record<string, unknown> = {
    "@type": "ImageObject",
    url: absoluteImageUrl(src),
  };
  if (options?.caption) object.caption = options.caption;
  if (credit?.creator) {
    object.creator = { "@type": "Person", name: credit.creator };
  }
  if (credit?.credit) object.creditText = credit.credit;
  if (credit?.copyrightNotice) object.copyrightNotice = credit.copyrightNotice;
  if (credit?.license) object.license = credit.license;
  if (credit?.acquireLicensePage) {
    object.acquireLicensePage = credit.acquireLicensePage;
  }
  return object;
}

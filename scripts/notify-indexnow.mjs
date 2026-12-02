/**
 * Notifica URLs canónicas a IndexNow (Bing y participantes).
 *
 * Requisitos:
 *   INDEXNOW_KEY en el entorno (8–128 chars: a-z A-Z 0-9 -)
 *   public/{INDEXNOW_KEY}.txt publicado con el mismo valor
 *
 * Uso:
 *   node scripts/notify-indexnow.mjs
 *   node scripts/notify-indexnow.mjs /desarrollo-web /recursos
 *
 * Sin INDEXNOW_KEY: sale 0 y no falla el pipeline.
 */
const SITE = "https://agithecreator.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const DEFAULT_PATHS = [
  "/",
  "/desarrollo-web",
  "/automatizacion-de-procesos",
  "/desarrollo-web-valladolid",
  "/precios",
  "/presupuesto",
  "/contacto",
  "/recursos",
  "/laboratorio",
  "/como-trabajamos",
  "/herramientas/calculadora-tiempo",
  "/recursos/articulos/que-tareas-automatizar",
  "/recursos/articulos/web-a-medida-o-herramienta",
  "/recursos/articulos/rediseno-o-mejora",
  // Cumplimiento (prioridad baja): no se incluyen en el envío automático.
  // Se pueden notificar a mano si hace falta: npm run seo:indexnow -- /legal
];

function getKey() {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) return undefined;
  return key;
}

function toCanonical(input) {
  try {
    const parsed = new URL(input, SITE);
    if (parsed.origin !== SITE) return null;
    parsed.hash = "";
    const out = parsed.toString().replace(/\/$/, "");
    return out || SITE;
  } catch {
    return null;
  }
}

const args = process.argv.slice(2);
const key = getKey();

if (!key) {
  console.log("IndexNow omitido: INDEXNOW_KEY no configurada.");
  process.exit(0);
}

const raw = args.length > 0 ? args : DEFAULT_PATHS;
const urlList = [...new Set(raw.map(toCanonical).filter(Boolean))];

if (urlList.length === 0) {
  console.error("Ninguna URL canónica válida.");
  process.exit(1);
}

const body = {
  host: new URL(SITE).host,
  key,
  keyLocation: `${SITE}/${key}.txt`,
  urlList,
};

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
  signal: AbortSignal.timeout(8000),
});

console.log(`IndexNow status=${res.status} urls=${urlList.length}`);
if (res.status === 202) {
  console.log("202: clave pendiente de verificación o primera aceptación.");
}
if (!res.ok && res.status !== 202) {
  const text = await res.text().catch(() => "");
  console.error(text.slice(0, 500));
  process.exit(1);
}

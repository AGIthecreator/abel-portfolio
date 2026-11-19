import type { MetadataRoute } from "next";
import { ARTICLES, articlePath } from "@/lib/content/articles";
import { SITE_URL } from "@/lib/seo/site";

/**
 * URLs canónicas indexables + imágenes representativas descubribles
 * (image sitemap embebido vía campo `images` de Next.js MetadataRoute).
 * Sin lastModified inventado.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      priority: 1,
      images: [`${SITE_URL}/og-image.png`],
    },
    {
      url: `${SITE_URL}/desarrollo-web`,
      priority: 0.9,
      images: [`${SITE_URL}/DesarrolloHero.webp`],
    },
    {
      url: `${SITE_URL}/automatizacion-de-procesos`,
      priority: 0.9,
      images: [`${SITE_URL}/AutomatizacionHero.webp`],
    },
    {
      url: `${SITE_URL}/precios`,
      priority: 0.88,
      images: [`${SITE_URL}/og-image.png`],
    },
    {
      url: `${SITE_URL}/desarrollo-web-valladolid`,
      priority: 0.8,
      images: [`${SITE_URL}/ValladolidHero.webp`],
    },
    { url: `${SITE_URL}/laboratorio`, priority: 0.75 },
    {
      url: `${SITE_URL}/como-trabajamos`,
      priority: 0.75,
      images: [`${SITE_URL}/como-trabajamos-setup.webp`],
    },
    { url: `${SITE_URL}/presupuesto`, priority: 0.8 },
    { url: `${SITE_URL}/contacto`, priority: 0.75 },
    {
      url: `${SITE_URL}/recursos`,
      priority: 0.7,
      images: [`${SITE_URL}/recursos/destacado.jpg`],
    },
    {
      url: `${SITE_URL}/herramientas/calculadora-tiempo`,
      priority: 0.68,
      images: [`${SITE_URL}/recursos/calculadora-mesa.jpg`],
    },
    ...ARTICLES.map((article) => ({
      url: `${SITE_URL}${articlePath(article.slug)}`,
      priority: 0.62,
      images: [`${SITE_URL}${article.image.src}`],
    })),
    { url: `${SITE_URL}/legal`, priority: 0.3 },
    { url: `${SITE_URL}/privacy`, priority: 0.3 },
    { url: `${SITE_URL}/cookies`, priority: 0.3 },
  ];
}

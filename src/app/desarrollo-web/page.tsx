import type { Metadata } from "next";
import { SiteNavbar } from "@/components/SiteNavbar";
import { Footer } from "@/components/sections/Footer";
import { DesarrolloWebContent } from "@/components/services/DesarrolloWebContent";
import { absoluteImageUrl } from "@/lib/seo/image-credits";
import {
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/seo/site";

const TITLE = "Desarrollo web para negocios";
const DESCRIPTION =
  "Desarrollo de páginas web para negocios: claridad, confianza y un siguiente paso. Diseño, base técnica y sistemas cuando hacen falta. Desde Valladolid para toda España.";
const HERO_IMAGE = "/DesarrolloHero.webp";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/desarrollo-web#webpage`,
      url: `${SITE_URL}/desarrollo-web`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "es-ES",
      isPartOf: { "@id": WEBSITE_ID },
      primaryImageOfPage: absoluteImageUrl(HERO_IMAGE),
      about: { "@id": `${SITE_URL}/desarrollo-web#service` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/desarrollo-web#service`,
      name: "Desarrollo web para negocios",
      url: `${SITE_URL}/desarrollo-web`,
      description: DESCRIPTION,
      image: absoluteImageUrl(HERO_IMAGE),
      provider: {
        "@id": ORGANIZATION_ID,
      },
      areaServed: [
        { "@type": "Country", name: "España" },
        { "@type": "City", name: "Valladolid" },
      ],
    },
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/desarrollo-web" },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Una web con función clara: entender qué haces, transmitir confianza y facilitar el siguiente paso.",
    url: `${SITE_URL}/desarrollo-web`,
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/DesarrolloHero.webp",
        width: 1200,
        height: 630,
        alt: "Escritorio de trabajo con pantallas y diseño web en progreso.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Criterio, claridad y base técnica. Sin relleno disfrazado de contenido.",
    images: ["/DesarrolloHero.webp"],
  },
};

export default function DesarrolloWebPage() {
  return (
    <>
      <SiteNavbar />
      <main>
        <DesarrolloWebContent />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { SiteNavbar } from "@/components/SiteNavbar";
import { Footer } from "@/components/sections/Footer";
import { DesarrolloWebValladolidContent } from "@/components/services/DesarrolloWebValladolidContent";
import { absoluteImageUrl } from "@/lib/seo/image-credits";
import {
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/seo/site";

const TITLE = "Desarrollo web en Valladolid";
const DESCRIPTION =
  "Páginas web, diseño web y automatización para negocios en Valladolid. Trato directo con quien desarrolla. En persona cuando aporta y en remoto para toda España.";
const HERO_IMAGE = "/ValladolidHero.webp";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/desarrollo-web-valladolid#webpage`,
      url: `${SITE_URL}/desarrollo-web-valladolid`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "es-ES",
      isPartOf: { "@id": WEBSITE_ID },
      primaryImageOfPage: absoluteImageUrl(HERO_IMAGE),
      about: { "@id": `${SITE_URL}/desarrollo-web-valladolid#service` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/desarrollo-web-valladolid#service`,
      name: "Desarrollo web en Valladolid",
      serviceType: "Desarrollo web",
      url: `${SITE_URL}/desarrollo-web-valladolid`,
      description: DESCRIPTION,
      image: absoluteImageUrl(HERO_IMAGE),
      provider: {
        "@id": ORGANIZATION_ID,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Valladolid",
        },
        {
          "@type": "Country",
          name: "España",
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/desarrollo-web-valladolid" },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Páginas web y automatización para negocios de Valladolid y de toda España. Sin tarifa local distinta.",
    url: `${SITE_URL}/desarrollo-web-valladolid`,
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/ValladolidHero.webp",
        width: 1200,
        height: 630,
        alt: "Vistas de Valladolid al atardecer.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Páginas web, diseño y automatización. Trato directo, aquí o a distancia.",
    images: ["/ValladolidHero.webp"],
  },
};

export default function DesarrolloWebValladolidPage() {
  return (
    <>
      <SiteNavbar />
      <main>
        <DesarrolloWebValladolidContent />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

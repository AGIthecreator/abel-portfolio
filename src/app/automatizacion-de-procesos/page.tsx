import type { Metadata } from "next";
import { SiteNavbar } from "@/components/SiteNavbar";
import { Footer } from "@/components/sections/Footer";
import { AutomatizacionProcesosContent } from "@/components/services/AutomatizacionProcesosContent";
import { formatEurAmount, PUBLIC_RATES } from "@/lib/commerce/rates";
import { absoluteImageUrl } from "@/lib/seo/image-credits";
import {
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/seo/site";

const TITLE = "Automatización de procesos para negocios";
const DESCRIPTION = `Automatización de procesos para negocios de toda España, desde Valladolid. Formularios, reservas, avisos e integraciones. Desde ${formatEurAmount(PUBLIC_RATES.sistemasFromEur)} + IVA.`;
const HERO_IMAGE = "/AutomatizacionHero.webp";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/automatizacion-de-procesos#webpage`,
      url: `${SITE_URL}/automatizacion-de-procesos`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "es-ES",
      isPartOf: { "@id": WEBSITE_ID },
      primaryImageOfPage: absoluteImageUrl(HERO_IMAGE),
      about: { "@id": `${SITE_URL}/automatizacion-de-procesos#service` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/automatizacion-de-procesos#service`,
      name: "Automatización de procesos para negocios",
      url: `${SITE_URL}/automatizacion-de-procesos`,
      description:
        "Automatización de procesos: primero el proceso, después la herramienta. Entrada, decisión, acción y seguimiento.",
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
  alternates: { canonical: "/automatizacion-de-procesos" },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Entrada, decisión, acción y seguimiento. Sin meter IA porque sí.",
    url: `${SITE_URL}/automatizacion-de-procesos`,
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/AutomatizacionHero.webp",
        width: 1200,
        height: 630,
        alt: "Espacio de trabajo con pantallas y flujos de automatización.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description: `Menos tareas repetidas. Más tiempo para el negocio. Desde ${formatEurAmount(PUBLIC_RATES.sistemasFromEur)} + IVA.`,
    images: ["/AutomatizacionHero.webp"],
  },
};

export default function AutomatizacionDeProcesosPage() {
  return (
    <>
      <SiteNavbar />
      <main>
        <AutomatizacionProcesosContent />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

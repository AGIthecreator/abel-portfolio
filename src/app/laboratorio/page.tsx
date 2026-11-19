import type { Metadata } from "next";
import { SiteNavbar } from "@/components/SiteNavbar";
import { LaboratorioShell } from "@/components/lab/LaboratorioShell";
import { Footer } from "@/components/sections/Footer";
import {
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/seo/site";

const TITLE = "Laboratorio de automatizaciones para negocios";
const DESCRIPTION =
  "Demostración interactiva de automatización de procesos: entra una solicitud, el sistema decide y ves un proceso de negocio ejecutarse solo.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/laboratorio" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Prueba una automatización para negocios: una demostración paso a paso de un proceso automatizado.",
    url: `${SITE_URL}/laboratorio`,
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Entra al laboratorio y prueba una automatización de procesos en marcha.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  url: `${SITE_URL}/laboratorio`,
  inLanguage: "es-ES",
  description: DESCRIPTION,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORGANIZATION_ID },
};

export default function LaboratorioPage() {
  return (
    <>
      <SiteNavbar />
      <main>
        <LaboratorioShell />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

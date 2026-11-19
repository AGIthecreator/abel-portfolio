import type { Metadata } from "next";
import { SiteNavbar } from "@/components/SiteNavbar";
import { ContactPageContent } from "@/components/sections/ContactPageContent";
import { Footer } from "@/components/sections/Footer";
import { COLLABORATORS, OPERATOR } from "@/lib/contact/info";
import {
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/site";

const TITLE = "Contacto";
const DESCRIPTION =
  "Escribe a Abel en AGI TheCreator. Email, WhatsApp y un mensaje breve. Estudio en Valladolid para negocios de toda España. Si quieres plantear un proyecto, puedes empezar por el diagnóstico.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `${TITLE} | ${SITE_NAME}`,
  url: `${SITE_URL}/contacto`,
  about: { "@id": ORGANIZATION_ID },
  mentions: [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: OPERATOR.fullName,
      jobTitle: "Fundador y desarrollador",
    },
    {
      "@type": "Person",
      name: "Aitor Martínez Rollán",
      jobTitle: COLLABORATORS[0].role,
      url: COLLABORATORS[0].href,
      worksFor: {
        "@type": "Organization",
        name: COLLABORATORS[0].studio,
        url: COLLABORATORS[0].href,
      },
    },
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contacto" },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Habla directamente con quien desarrolla: webs, automatizaciones y sistemas para negocios. Desde Valladolid para toda España.",
    url: `${SITE_URL}/contacto`,
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AGI TheCreator: contacto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Email, WhatsApp o un mensaje breve. Respuesta directa, sin intermediarios.",
    images: ["/og-image.png"],
  },
};

export default function ContactoPage() {
  return (
    <>
      <SiteNavbar />
      <main>
        <ContactPageContent />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

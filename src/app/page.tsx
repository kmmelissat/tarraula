import { Motion } from "@/components/motion";
import { Hero } from "@/components/hero";
import { Testimonials } from "@/components/testimonials";
import { Projects } from "@/components/projects";
import { Process } from "@/components/process";
import { History } from "@/components/history";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";

const SITE = "https://tarraula.us";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["InteriorDesigner", "LocalBusiness"],
      "@id": `${SITE}/#organization`,
      name: "Tarraula",
      alternateName: "Tarraula Interior Design Studio",
      url: SITE,
      logo: `${SITE}/images/compartidas/logo-tarraula-blanco-1.webp`,
      image: `${SITE}/images/inicio/Hero.webp`,
      description:
        "Estudio de diseño de interiores en El Salvador desde 1967. Interiorismo y decoración de casas y negocios, con proyectos llave en mano.",
      foundingDate: "1967",
      inLanguage: "es",
      areaServed: [
        { "@type": "Country", name: "El Salvador" },
        { "@type": "Country", name: "España" },
      ],
      knowsAbout: [
        "Diseño de interiores",
        "Interiorismo residencial",
        "Interiorismo comercial",
        "Decoración",
        "Proyectos llave en mano",
      ],
      makesOffer: ["Diseño de interiores residencial", "Diseño de interiores comercial", "Proyectos llave en mano"].map(
        (name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, areaServed: "El Salvador" } }),
      ),
      sameAs: ["https://instagram.com/tarraula_sv", "https://youtube.com/@tarraula"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Tarraula",
      inLanguage: "es-SV",
      publisher: { "@id": `${SITE}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Motion />
      <main>
        <Hero />

        <div data-hero-cover className="relative z-10">

        <Testimonials />

        <Projects />

        <Process />

        <History />

        <Cta />
        </div>
      </main>

      <Footer />
    </>
  );
}

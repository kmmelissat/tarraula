import Image from "next/image";
import { Button } from "@/components/button";

const photo = { src: "https://tarraula.us/images/proyectos/oceana/1.webp", ratio: 1920 / 1080 };

/** Cierre: invitación a contactar. Misma caja de selección que el resto de títulos. */
export function Cta() {
  return (
    <section className="relative bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-28 lg:grid-cols-12 lg:gap-12 lg:py-36">
        <div className="lg:col-span-6">
          <p data-reveal className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted">
            <span className="h-px w-10 bg-foreground/40" />
            Contacto
          </p>
          <h2 data-split className="mt-6 font-serif text-5xl leading-[1.02] md:text-7xl">
            ¿Tienes un proyecto en{" "}
            <span className="relative inline-block px-3 italic text-primary-500">
              mente?
              {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((c) => (
                <span key={c} aria-hidden className={`absolute size-2 bg-primary-500 ${c}`} />
              ))}
              <span aria-hidden className="pointer-events-none absolute inset-0 border border-primary-500" />
            </span>
          </h2>
          <p data-reveal className="mt-8 max-w-md text-lg text-muted">
            Cuéntanos tu idea y nuestro equipo estará encantado de acompañarte en cada paso del camino.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href="/quiero-mi-proyecto" arrow data-magnetic>
              ¿Hablamos?
            </Button>
            <a
              href="https://instagram.com/tarraula_sv"
              className="text-xs uppercase tracking-[0.2em] underline decoration-foreground/30 underline-offset-8 transition hover:decoration-primary-500"
            >
              o escríbenos por Instagram
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div data-clip className="overflow-hidden" style={{ aspectRatio: photo.ratio }}>
            <div data-parallax className="relative size-full scale-110">
              <Image src={photo.src} alt="Proyecto de diseño de interiores Oceana, Costa Real" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain" />
            </div>
          </div>
          <p data-reveal className="mt-4 flex justify-between text-xs uppercase tracking-[0.2em] text-muted">
            <span>Oceana</span>
            <span>Costa Real</span>
          </p>
        </div>
      </div>
    </section>
  );
}

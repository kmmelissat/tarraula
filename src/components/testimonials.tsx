"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button, ArrowTile } from "@/components/button";
import { useRouter } from "next/navigation";

const img = (p: string) => `https://tarraula.us/images/${p}`;

// TODO: reemplazar `summary` por un extracto real de cada testimonio.
// ratio = ancho/alto real de la foto: todas se muestran completas, sin recortar.
const items = [
  {
    name: "Margarita Vasquez",
    project: "Villas del Norte",
    place: "El Escalón",
    href: "/proyectos/villas-del-norte#testimonio",
    src: "quiero-mi-proyecto/testimonio-margarita.webp",
    ratio: 1296 / 800,
    summary: "Margarita nos cuenta cómo fue transformar su casa en Villas del Norte junto al equipo de Tarraula, del primer boceto a la entrega.",
  },
  {
    name: "Carsten",
    project: "Villa Albe",
    place: "Jávea",
    href: "/proyectos/villa-albe#testimonio",
    src: "quiero-mi-proyecto/testimonio-carsten.webp",
    ratio: 768 / 1328,
    summary: "Carsten comparte su experiencia con Villa Albe, el proyecto que Tarraula desarrolló para él en Jávea, España.",
  },
  {
    name: "Vanessa Rubio",
    project: "Torre Nest",
    place: "San Benito",
    href: "/proyectos/apartamento-nest#testimonio",
    src: "quiero-mi-proyecto/testimonio-vanessa.webp",
    ratio: 3 / 2,
    summary: "Vanessa habla de su apartamento en Torre Nest, en San Benito, y de cómo se vivió el proceso con Tarraula.",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const router = useRouter();
  const canHover = () => window.matchMedia("(hover: hover)").matches;
  const t = items[active];

  return (
    <section className="relative overflow-hidden rounded-t-[2.5rem] bg-background shadow-[0_-40px_90px_-30px_rgba(0,0,0,0.55)] lg:rounded-t-[4rem]">
      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-4">
          <p className="flex items-start gap-3 text-[0.7rem] uppercase tracking-[0.3em] text-accent lg:pt-3">
            <span className="mt-2 h-px w-8 bg-accent" />
            Testimonios
          </p>
          <h2 data-split className="font-serif text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.03] tracking-tight lg:col-span-2">
            Lo que dicen nuestros <span className="relative inline-block border border-accent/70 px-[0.18em]">
              {["-left-[0.28rem] -top-[0.28rem]", "-right-[0.28rem] -top-[0.28rem]", "-bottom-[0.28rem] -left-[0.28rem]", "-bottom-[0.28rem] -right-[0.28rem]"].map((c) => (
                <span key={c} aria-hidden className={`absolute size-[0.5rem] border border-accent bg-background ${c}`} />
              ))}
              <em className="text-accent">clientes</em>
            </span>
          </h2>
          <p data-reveal className="text-muted lg:pt-3">
            Cada proyecto es una historia. Escucha a quienes ya han vivido la experiencia Tarraula.
          </p>
        </div>

        {/* ── Desktop: photos side by side, same height, uncropped ── */}
        <div className="mt-16 hidden lg:mt-20 lg:block">
          <div data-t-row className="flex gap-4">
            {items.map((it, i) => {
              const on = active === i;
              return (
                <button
                  key={it.name}
                  type="button"
                  aria-pressed={on}
                  onMouseEnter={() => canHover() && setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => (on ? router.push(it.href) : setActive(i))}
                  style={{ flexGrow: it.ratio, flexBasis: 0, aspectRatio: it.ratio }}
                  data-t-card className="group relative block cursor-pointer overflow-hidden bg-surface text-left"
                >
                  <span data-t-img className="absolute inset-0 block">
                    <Image
                      src={img(it.src)}
                      alt={`Testimonio de ${it.name}, cliente de Tarraula`}
                      fill
                      sizes="40vw"
                      className={`object-cover transition duration-[900ms] ease-out ${on ? "scale-[1.03]" : "scale-100 saturate-[0.6] brightness-[0.85]"}`}
                    />
                  </span>
                  <span className={`absolute inset-x-0 bottom-0 h-1 origin-left bg-accent transition-transform duration-700 ${on ? "scale-x-100" : "scale-x-0"}`} />
                  <span className="absolute left-4 top-4 font-serif text-sm text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]">0{i + 1}</span>
                  <ArrowTile className={`absolute right-4 top-4 transition duration-500 ${on ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`} />
                </button>
              );
            })}
          </div>

          {/* summary that unfolds under the photos */}
          <div data-t-summary className="mt-8 grid grid-cols-12 items-start gap-6 border-t border-foreground pt-8">
            <div key={active} className="col-span-4 animate-[fadeUp_0.7s_cubic-bezier(0.16,1,0.3,1)_both]">
              <p className="font-serif text-3xl leading-tight xl:text-4xl">{t.name}</p>
              <p className="mt-2 text-sm text-muted">
                {t.project} · {t.place}
              </p>
            </div>
            <div key={`s${active}`} className="col-span-5 col-start-6 animate-[fadeUp_0.7s_0.08s_cubic-bezier(0.16,1,0.3,1)_both]">
              <p className="font-serif text-2xl leading-snug">{t.summary}</p>
            </div>
            <div key={`l${active}`} className="col-span-2 col-start-11 flex justify-end animate-[fadeUp_0.7s_0.16s_cubic-bezier(0.16,1,0.3,1)_both]">
              <Button href={t.href} arrow>
                Ver testimonio completo
              </Button>
            </div>
          </div>
        </div>

        {/* ── Mobile / tablet: stacked cards with summary always visible ── */}
        <div className="mt-14 space-y-14 lg:hidden">
          {items.map((it, i) => (
            <article key={it.name}>
              <Link href={it.href} className={`relative block overflow-hidden bg-surface ${i === 1 ? "mx-auto max-w-xs" : ""}`} style={{ aspectRatio: it.ratio }}>
                <Image src={img(it.src)} alt={`Testimonio de ${it.name}, cliente de Tarraula`} fill sizes="100vw" className="object-cover" />
              </Link>
              <div className="mt-5 border-t border-foreground pt-4">
                <p className="font-serif text-3xl">{it.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {it.project} · {it.place}
                </p>
                <p className="mt-4 text-muted">{it.summary}</p>
                <Button href={it.href} className="mt-5" arrow>
                  Ver testimonio completo
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

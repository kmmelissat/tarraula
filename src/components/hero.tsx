import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/button";

const SITE = "https://tarraula.us";
const img = (p: string) => `${SITE}/images/${p}`;

const nav = [
  ["Inicio", "/"],
  ["Nuestra empresa", "/nuestra-empresa"],
  ["Proyectos", "/proyectos"],
  ["Colaboradores", "/colaboradores"],
];

const words = ["vivir", "trabajar", "disfrutar", "soñar", "crear"];


export function Hero() {
  return (
    <section data-hero className="sticky top-0 isolate flex h-[100svh] min-h-[34rem] flex-col overflow-hidden bg-foreground text-white">
      {/* full photo, no tint */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={img("inicio/Hero.webp")}
          alt="Sala y comedor con diseño de interiores de Tarraula en El Salvador"
          fill
          priority
          sizes="100vw"
          className="scale-[1.06] object-cover"
          data-hero-img
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />
        <div data-hero-veil className="absolute inset-0 bg-foreground opacity-0" />
      </div>

      {/* blueprint grid overlay */}
      <div aria-hidden data-hero-grid className="pointer-events-none absolute inset-0 -z-[5]">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-4 px-6">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} data-grid-col className={`origin-top border-l border-white/20 ${i === 3 ? "border-r" : ""}`} />
          ))}
        </div>
        <div data-grid-row className="absolute inset-x-0 top-[4.75rem] origin-left border-t border-white/20" />
        <div className="absolute inset-x-0 top-[4.75rem]">
          <div className="mx-auto grid max-w-7xl grid-cols-4 px-6">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="relative h-0">
                <span className="absolute -left-[0.55rem] -top-[0.7rem] text-lg font-extralight leading-none text-white/70">+</span>
                {i === 3 && <span className="absolute -right-[0.55rem] -top-[0.7rem] text-lg font-extralight leading-none text-white/70">+</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* vertical side label */}
      <p aria-hidden className="absolute right-4 top-1/2 hidden -translate-y-1/2 text-[0.65rem] uppercase tracking-[0.4em] text-white/70 [writing-mode:vertical-rl] xl:block">
        Interiorismo · Desde 1967 · Scroll ↓
      </p>

      {/* header */}
      <header data-hero-header className="relative z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:py-6">
          <Link href="/" aria-label="Tarraula">
            <Image src={img("compartidas/logo-tarraula-blanco-1.webp")} alt="Tarraula" width={140} height={40} className="h-8 w-auto" priority />
          </Link>
          <nav className="hidden items-center gap-9 text-sm md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="text-white/85 transition hover:text-white">
                {l}
              </a>
            ))}
          </nav>
          <Button href="/quiero-mi-proyecto" variant="outline-light" size="sm" className="hidden md:inline-flex">
            Hablemos
          </Button>
        </div>
      </header>

      {/* copy */}
      <div data-hero-content className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-8 pt-6 lg:pb-10">
        <p data-hero-eyebrow className="mt-auto flex items-center gap-4 text-[0.7rem] uppercase tracking-[0.3em] text-white/85">
          <span data-hero-line className="h-px w-12 origin-left bg-white/70" />
          Diseño de interiores · El Salvador · Desde 1967
        </p>

        <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.25rem,min(6.2vw,10.5svh),6rem)] leading-[1.02] tracking-tight">
          <span className="sr-only">Tarraula, diseño de interiores en El Salvador. </span>
          <span data-hero-title className="block">
            Decoramos el espacio en el que quieres
          </span>
          <span data-hero-rotator className="mt-3 block">
            <span className="relative inline-block border border-white/70 px-[0.3em] align-bottom">
              {["-left-[0.28rem] -top-[0.28rem]", "-right-[0.28rem] -top-[0.28rem]", "-bottom-[0.28rem] -left-[0.28rem]", "-bottom-[0.28rem] -right-[0.28rem]"].map((c) => (
                <span key={c} aria-hidden className={`absolute size-[0.55rem] border border-white/80 bg-foreground ${c}`} />
              ))}
              <span className="inline-grid overflow-hidden pb-[0.14em] pr-[0.08em] italic">
                {words.map((w, i) => (
                  <span key={w} data-rotator-word aria-hidden={i ? true : undefined} className={`[grid-area:1/1] ${i ? "opacity-0" : ""}`}>
                    {w}
                  </span>
                ))}
              </span>
            </span>
            <span>.</span>
          </span>
        </h1>

        <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p data-hero-body className="max-w-lg text-base leading-relaxed text-white/85 lg:text-lg">
              Más de 50 años transformando casas y negocios en El Salvador y España. Nos encargamos de todo: desde el primer boceto a la llave en mano.
            </p>
            <div data-hero-cta className="mt-6 flex flex-wrap items-center gap-6">
              <Button href="/quiero-mi-proyecto" data-magnetic>
                Quiero mi proyecto
              </Button>
              <a href="/proyectos" className="group text-sm text-white/90 transition hover:text-white">
                <span className="border-b border-white/50 pb-0.5 transition group-hover:border-white">Ver proyectos</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

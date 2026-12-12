import Image from "next/image";
import Link from "next/link";

const logo = "https://tarraula.us/images/compartidas/logo-tarraula-blanco-1.webp";

const nav = [
  ["Inicio", "/"],
  ["Nuestra empresa", "/nuestra-empresa"],
  ["Proyectos", "/proyectos"],
  ["Colaboradores", "/colaboradores"],
  ["Quiero mi proyecto", "/quiero-mi-proyecto"],
] as const;

const social = [
  ["Instagram", "https://instagram.com/tarraula_sv"],
  ["YouTube", "https://youtube.com/@tarraula"],
] as const;

const legal = [
  ["Legal", "/legal"],
  ["Privacidad", "/privacidad"],
  ["Cookies", "/cookies"],
] as const;

const linkCls = "group inline-flex items-center gap-2 transition hover:text-white";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-foreground text-on-dark/70">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 pt-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Image src={logo} alt="Tarraula" width={140} height={40} className="h-10 w-auto" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Estudio de interiorismo en El Salvador y España. Más de 50 años transformando espacios en hogares únicos.
          </p>
        </div>

        <nav aria-label="Pie de página" className="lg:col-span-3 lg:col-start-7">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Navegar</p>
          <ul className="mt-6 space-y-3 text-sm">
            {nav.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className={linkCls}>
                  {l}
                  <span aria-hidden className="-translate-x-2 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Síguenos</p>
          <ul className="mt-6 space-y-3 text-sm">
            {social.map(([l, h]) => (
              <li key={h}>
                <a href={h} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {l}
                  <span aria-hidden className="-translate-x-2 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* wordmark gigante: se desliza con el scroll */}
      <div aria-hidden className="mt-20 select-none whitespace-nowrap leading-[0.8]">
        <div
          data-footer-mark
          className="font-serif italic text-[clamp(6rem,24vw,22rem)] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.22)]"
        >
          Tarraula · Tarraula · Tarraula
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>Propuesta de rediseño no oficial · sin relación con Tarraula · contenido de tarraula.us</p>
          <ul className="flex gap-6">
            {legal.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="transition hover:text-white">{l}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

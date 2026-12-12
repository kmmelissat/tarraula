import type { Metadata } from "next";
import { Button } from "@/components/button";

export const metadata: Metadata = { title: "Design system · Tarraula", robots: { index: false } };

const primary = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const neutral = [50, 100, 200, 300, 400, 500, 600, 700, 900];
const brand = [
  ["Primary", "#3D6F7D", "bg-primary-500"],
  ["Charcoal", "#383435", "bg-neutral-700"],
  ["Ink", "#2D292A", "bg-neutral-900"],
];

function Swatch({ v, label }: { v: string; label: string }) {
  return (
    <div>
      <div className="h-16 border border-line" style={{ background: `var(--color-${v})` }} />
      <p className="mt-1 text-xs text-muted">{label}</p>
    </div>
  );
}

export default function DesignSystem() {
  return (
    <main className="mx-auto max-w-5xl space-y-16 px-6 py-16">
      <header>
        <p className="text-xs uppercase tracking-[0.25em] text-accent">Tarraula</p>
        <h1 className="font-serif text-5xl">Design system</h1>
      </header>

      <section>
        <h2 className="font-serif text-3xl">Marca</h2>
        <div className="mt-6 grid grid-cols-3 gap-4">
          {brand.map(([n, hex, cls]) => (
            <div key={n}>
              <div className={`h-28 ${cls}`} />
              <p className="mt-2 font-medium">{n}</p>
              <p className="text-sm text-muted">{hex}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-3xl">Escalas</h2>
        <p className="mt-4 text-sm text-muted">Primary</p>
        <div className="mt-2 grid grid-cols-5 gap-3 md:grid-cols-10">
          {primary.map((n) => <Swatch key={n} v={`primary-${n}`} label={`${n}`} />)}
        </div>
        <p className="mt-6 text-sm text-muted">Neutral</p>
        <div className="mt-2 grid grid-cols-5 gap-3 md:grid-cols-9">
          {neutral.map((n) => <Swatch key={n} v={`neutral-${n}`} label={`${n}`} />)}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-3xl">Tipografía</h2>
        <div className="mt-6 space-y-4">
          <p className="font-serif text-6xl leading-none">Display 60 — Playfair Display</p>
          <p className="font-serif text-4xl">Heading 36 — Playfair Display</p>
          <p className="font-serif text-2xl">Heading 24 — Playfair Display</p>
          <p className="text-lg">Body large 18 — DM Sans. Decoramos el espacio en el que quieres vivir.</p>
          <p className="text-base">Body 16 — DM Sans. Más de 50 años transformando casas y negocios.</p>
          <p className="text-sm text-muted">Small 14 muted — DM Sans</p>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Eyebrow 12 — DM Sans</p>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-3xl">Botones</h2>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button href="#" variant="primary" arrow>Primario</Button>
          <Button href="#" variant="outline">Secundario</Button>
          <Button href="#" variant="primary" size="sm">Pequeño</Button>
          <div className="bg-foreground p-4">
            <Button href="#" variant="outline-light">Sobre oscuro</Button>
          </div>
        </div>
      </section>
    </main>
  );
}

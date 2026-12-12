import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Único estilo de botón del sitio: cuadrado, mayúsculas, espaciado amplio.
 * primary → acción principal · outline → sobre fondo claro · outline-light → sobre foto/fondo oscuro
 */
const variants = {
  primary: "bg-primary-500 text-white hover:bg-primary-600",
  outline: "border border-foreground text-foreground hover:bg-foreground hover:text-on-dark",
  "outline-light": "border border-white/60 text-white hover:bg-white hover:text-foreground",
} as const;

const sizes = {
  md: "px-9 py-4",
  sm: "px-6 py-2.5",
} as const;

type Props = ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  arrow?: boolean;
};

export function Button({ variant = "primary", size = "md", arrow = false, className = "", children, ...rest }: Props) {
  return (
    <Link
      {...rest}
      className={`group inline-flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.2em] transition ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {arrow && (
        <span aria-hidden className="transition group-hover:translate-x-1">
          →
        </span>
      )}
    </Link>
  );
}

/** Marca cuadrada para flechas decorativas sobre tarjetas (mismo lenguaje que los botones). */
export function ArrowTile({ className = "", children = "↗" }: { className?: string; children?: string }) {
  return (
    <span aria-hidden className={`grid size-11 place-items-center bg-background text-foreground ${className}`}>
      {children}
    </span>
  );
}

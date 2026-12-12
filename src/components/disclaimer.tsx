"use client";

import { useEffect, useRef } from "react";

export const SHOW_DISCLAIMER = "tarraula:show-disclaimer";

/** Dispara el aviso desde cualquier componente (p. ej. navegación programática). */
export function showDisclaimer() {
  window.dispatchEvent(new Event(SHOW_DISCLAIMER));
}

/**
 * Esta web es una propuesta de rediseño, no el sitio real de Tarraula.
 * Cualquier enlace/botón de navegación abre este aviso en lugar de navegar.
 */
export function Disclaimer() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      const d = ref.current;
      if (d && !d.open) d.showModal();
    };

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a[href]");
      if (!el || el.closest("[data-allow-nav]")) return;
      const href = el.getAttribute("href") ?? "";
      if (href.startsWith("#") || href === "") return;
      e.preventDefault();
      e.stopPropagation();
      open();
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener(SHOW_DISCLAIMER, open);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(SHOW_DISCLAIMER, open);
    };
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      data-allow-nav
      aria-labelledby="disclaimer-title"
      onClick={(e) => e.target === ref.current && close()}
      className="m-auto w-[min(92vw,34rem)] bg-background p-0 text-foreground shadow-2xl backdrop:bg-foreground/70 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-8 md:p-10">
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar"
          className="absolute right-4 top-4 grid size-9 place-items-center text-xl leading-none text-muted transition hover:text-foreground"
        >
          ×
        </button>
        <p className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted">
          <span className="h-px w-10 bg-foreground/40" />
          Aviso
        </p>
        <h2 id="disclaimer-title" className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
          Esto es solo una <em className="text-primary-500">propuesta</em> de rediseño
        </h2>
        <div className="mt-5 space-y-3 text-muted">
          <p>
            Este no es el sitio oficial de Tarraula y no tengo ninguna asociación con ellos. Es una propuesta de
            rediseño, hecha como ejercicio para trabajar con ellos o como challenge de diseño.
          </p>
          <p>Los enlaces y botones no funcionan. Las fotos y los textos son de tarraula.us y pertenecen a sus dueños.</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button
            type="button"
            onClick={close}
            autoFocus
            className="bg-primary-500 px-9 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white transition hover:bg-primary-600"
          >
            Entendido
          </button>
          <a
            href="https://tarraula.us"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.2em] underline decoration-foreground/30 underline-offset-8 transition hover:decoration-primary-500"
          >
            Ver el sitio real ↗
          </a>
        </div>
      </div>
    </dialog>
  );
}

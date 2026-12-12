"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// `tag` + posición (%) = etiqueta que aparece sobre la foto cuando el paso está activo.
const steps = [
  { n: "01", title: "Queremos conocerte", text: "Una primera reunión para entender tus necesidades, gustos y el espacio a transformar. Tu visión es nuestro punto de partida.", tag: "Escuchamos", x: 44, y: 20, origin: "50% 25%" },
  { n: "02", title: "Desarrollamos tu proyecto", text: "Diseñamos una propuesta con planos, materiales y visualizaciones para que veas el resultado antes de ejecutarlo.", tag: "Diseñamos", x: 8, y: 48, origin: "25% 55%" },
  { n: "03", title: "Hacemos realidad tus sueños", text: "Coordinamos a todos los gremios y supervisamos cada detalle hasta la entrega. Tú solo tienes que disfrutar del resultado.", tag: "Construimos", x: 24, y: 86, origin: "60% 85%" },
];

export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // photo: wipe open + settle
        gsap.fromTo(
          "[data-pr-photo]",
          { clipPath: "inset(14% 14% 14% 14%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: "[data-pr-photo]", start: "top 95%", end: "top 35%", scrub: true } },
        );
        gsap.fromTo(
          "[data-pr-img]",
          { scale: 1.3 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-pr-photo]", start: "top 95%", end: "top 20%", scrub: true } },
        );

        // line fills + a dot travels along it
        const lineTrigger = { trigger: "[data-pr-steps]", start: "top 60%", end: "bottom 60%", scrub: true };
        gsap.fromTo("[data-pr-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: lineTrigger });
        gsap.fromTo("[data-pr-dot]", { top: "0%" }, { top: "100%", ease: "none", scrollTrigger: lineTrigger });
        gsap.to("[data-pr-pulse]", { scale: 2.6, autoAlpha: 0, duration: 1.6, ease: "power1.out", repeat: -1 });

        // slow push-in across the whole steps list
        gsap.fromTo(
          "[data-pr-zoom]",
          { scale: 1 },
          { scale: 1.28, ease: "none", scrollTrigger: { trigger: "[data-pr-steps]", start: "top 60%", end: "bottom 60%", scrub: true } },
        );

        // steps: spotlight, headline line-reveal, photo tag
        const items = gsap.utils.toArray<HTMLElement>("[data-pr-step]");
        gsap.set(items, { opacity: 0.25 });
        gsap.set("[data-pr-tag]", { autoAlpha: 0, y: 12 });
        items.forEach((el, i) => {
          const num = el.querySelector("[data-pr-num]");
          const title = el.querySelector("[data-pr-title]") as HTMLElement;
          const body = el.querySelector("[data-pr-body]");
          const tag = `[data-pr-tag="${i}"]`;
          gsap.set(body, { autoAlpha: 0, y: 16 });

          let played = false;
          let reveal: gsap.core.Tween | null = null;
          document.fonts.ready.then(() => {
            SplitText.create(title, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (self) => {
                reveal = gsap.from(self.lines, { yPercent: 110, duration: 1, stagger: 0.1, ease: "power4.out", paused: true });
                if (played) reveal.progress(1);
                return reveal;
              },
            });
          });

          ScrollTrigger.create({
            trigger: el,
            start: "top 62%",
            end: "bottom 62%",
            onToggle: (self) => {
              const on = self.isActive;
              gsap.to(el, { opacity: on ? 1 : 0.25, x: on ? 14 : 0, duration: 0.6, ease: "power3.out" });
              gsap.to(num, { color: on ? "var(--color-accent)" : "transparent", duration: 0.5 });
              gsap.to(tag, { autoAlpha: on ? 1 : 0, y: on ? 0 : 12, duration: 0.6, ease: "power3.out", overwrite: "auto" });
              if (on) {
                played = true;
                reveal?.play();
                gsap.to(body, { autoAlpha: 1, y: 0, duration: 0.9, delay: 0.25, ease: "power3.out" });
              }
            },
          });
        });

        // subtle 3D tilt following the cursor
        const wrap = root.current?.querySelector<HTMLElement>("[data-pr-tilt]");
        const cleanups: (() => void)[] = [];
        if (wrap && window.matchMedia("(hover: hover)").matches) {
          const rx = gsap.quickTo(wrap, "rotationX", { duration: 0.8, ease: "power3" });
          const ry = gsap.quickTo(wrap, "rotationY", { duration: 0.8, ease: "power3" });
          const move = (e: MouseEvent) => {
            const r = wrap.getBoundingClientRect();
            ry(((e.clientX - (r.left + r.width / 2)) / r.width) * 10);
            rx(-((e.clientY - (r.top + r.height / 2)) / r.height) * 10);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          wrap.addEventListener("mousemove", move);
          wrap.addEventListener("mouseleave", leave);
          cleanups.push(() => {
            wrap.removeEventListener("mousemove", move);
            wrap.removeEventListener("mouseleave", leave);
          });
        }
        return () => cleanups.forEach((c) => c());
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-background">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-12 lg:gap-8 lg:py-32">
        {/* sticky photo */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[8vh]" style={{ perspective: "1200px" }}>
            <div data-pr-tilt className="relative mx-auto w-full max-w-sm lg:mx-0 lg:h-[min(80vh,46rem)] lg:w-fit lg:max-w-none" style={{ transformStyle: "preserve-3d" }}>
              <div data-pr-photo className="relative aspect-[2/3] h-full w-full overflow-hidden bg-surface lg:w-auto">
                <div data-pr-img className="absolute inset-0">
                  <div data-pr-zoom className="absolute inset-0" style={{ transformOrigin: "50% 55%" }}>
                    <Image src="https://tarraula.us/images/inicio/foto-con-alejandro.webp" alt="Proceso Tarraula" fill sizes="(min-width:1024px) 32vw, 90vw" className="object-cover" />
                  </div>
                </div>
              </div>

              {/* photo tags (visible only for the active step) */}
              {steps.map((s, i) => (
                <div key={s.tag} data-pr-tag={i} className="pointer-events-none absolute z-10 flex items-center gap-2" style={{ left: `${s.x}%`, top: `${s.y}%`, transform: "translateZ(40px)" }}>
                  <span className="relative grid size-4 place-items-center">
                    <span className="absolute inset-0 rounded-full border border-white/90" />
                    <span className="size-1.5 rounded-full bg-white" />
                  </span>
                  <span className="h-px w-8 bg-white/90" />
                  <span className="bg-foreground/55 px-4 py-1.5 text-[0.65rem] uppercase tracking-[0.22em] text-white backdrop-blur-md">{s.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* copy + steps */}
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-8 bg-accent" />
            Cómo trabajamos
          </p>
          <h2 data-split className="mt-5 font-serif text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.04] tracking-tight">
            Te guiamos en cada paso de tu{" "}
            <span className="relative inline-block border border-accent/70 px-[0.18em]">
              {["-left-[0.28rem] -top-[0.28rem]", "-right-[0.28rem] -top-[0.28rem]", "-bottom-[0.28rem] -left-[0.28rem]", "-bottom-[0.28rem] -right-[0.28rem]"].map((c) => (
                <span key={c} aria-hidden className={`absolute size-[0.5rem] border border-accent bg-background ${c}`} />
              ))}
              <em className="text-accent">proyecto</em>
            </span>
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-lg text-muted">
            Entendemos que reformar o decorar puede ser estresante. Por eso estamos contigo desde el primer día hasta que abras la puerta de tu nuevo espacio.
          </p>

          <ol data-pr-steps className="relative mt-16 border-l border-line pl-8 lg:mt-24 lg:pl-12">
            <span data-pr-line aria-hidden className="absolute -left-px top-0 h-full w-px bg-accent" />
            <span data-pr-dot aria-hidden className="absolute -left-[0.4rem] top-0 z-10 size-[0.8rem] -translate-y-1/2">
              <span data-pr-pulse className="absolute inset-0 rounded-full bg-accent" />
              <span className="absolute inset-0 rounded-full bg-accent ring-4 ring-background" />
            </span>
            {steps.map((s) => (
              <li key={s.n} data-pr-step className="py-10 lg:min-h-[48vh] lg:py-16">
                <span data-pr-num className="block font-serif text-7xl leading-none text-transparent [-webkit-text-stroke:1px_var(--color-accent)] lg:text-8xl">
                  {s.n}
                </span>
                <h3 data-pr-title className="mt-6 font-serif text-3xl leading-tight lg:text-4xl">
                  {s.title}
                </h3>
                <p data-pr-body className="mt-4 max-w-md text-lg text-muted">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

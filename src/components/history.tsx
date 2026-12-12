"use client";

import { useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const img = (p: string) => `https://tarraula.us/images/${p}`;

const stats = [
  { n: 1967, s: "", l: "Año de fundación" },
  { n: 200, s: "+", l: "Proyectos realizados" },
  { n: 100, s: "%", l: "Satisfacción del cliente" },
  { n: 3, s: "", l: "Generaciones familiares" },
];

export function History() {
  const root = useRef<HTMLElement>(null);
  const year = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const now = new Date().getFullYear();
        const obj = { v: 1967 };
        const st = { trigger: "[data-h-year]", start: "top 85%", end: "bottom 35%", scrub: 0.6 };

        gsap.to(obj, {
          v: now,
          ease: "none",
          onUpdate: () => {
            if (year.current) year.current.textContent = String(Math.round(obj.v));
          },
          scrollTrigger: st,
        });
        gsap.fromTo("[data-h-year-text]", { color: "rgba(255,255,255,0)" }, { color: "var(--color-primary-300)", ease: "none", scrollTrigger: { ...st, start: "top 60%" } });
        gsap.fromTo("[data-h-ruler]", { backgroundPositionX: "0px" }, { backgroundPositionX: "-600px", ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-h-year-text]", { xPercent: 4 }, { xPercent: -4, ease: "none", scrollTrigger: st });

        // photos: wipe in, settle
        gsap.utils.toArray<HTMLElement>("[data-h-photo]").forEach((el, i) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", delay: i * 0.15, scrollTrigger: { trigger: el, start: "top 85%", once: true } },
          );
          gsap.from(el.querySelector("[data-h-img]"), { scale: 1.4, duration: 2, ease: "power3.out", delay: i * 0.15, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        });

        // stats rows draw their top line
        gsap.from("[data-h-stat]", { y: 40, autoAlpha: 0, stagger: 0.12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "[data-h-stats]", start: "top 85%", once: true } });
        gsap.from("[data-h-stat-line]", { scaleX: 0, transformOrigin: "left", stagger: 0.12, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: "[data-h-stats]", start: "top 85%", once: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-foreground text-on-dark">
      <div className="mx-auto max-w-7xl px-6 pt-24 lg:pt-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.3em] text-primary-300">
              <span className="h-px w-8 bg-primary-300" />
              Nuestra historia
            </p>
            <h2 data-split className="mt-5 font-serif text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.03] tracking-tight">
              Más de 50 años creando{" "}
              <span className="relative inline-block border border-primary-300/70 px-[0.18em]">
                {["-left-[0.28rem] -top-[0.28rem]", "-right-[0.28rem] -top-[0.28rem]", "-bottom-[0.28rem] -left-[0.28rem]", "-bottom-[0.28rem] -right-[0.28rem]"].map((c) => (
                  <span key={c} aria-hidden className={`absolute size-[0.5rem] border border-primary-300 bg-foreground ${c}`} />
                ))}
                <em className="text-primary-300">hogares</em>
              </span>{" "}
              en El Salvador
            </h2>
          </div>
          <p data-reveal className="text-lg text-on-dark/70 lg:col-span-4 lg:pt-3">
            Tarraula es una empresa familiar fundada en 1967, siempre vinculada al mundo del mueble, la decoración y el diseño de interiores. Con más de cinco décadas de experiencia, seguimos con la misma vocación: crear espacios que enamoren.
          </p>
        </div>
      </div>

      {/* giant year that counts up to today, over a sliding ruler */}
      <div data-h-year className="relative mt-16 select-none overflow-hidden lg:mt-24" aria-hidden>
        <p
          data-h-year-text
          className="whitespace-nowrap text-center font-serif text-[clamp(7rem,26vw,24rem)] italic leading-[0.9] text-transparent [-webkit-text-stroke:1px_var(--color-primary-300)]"
        >
          <span ref={year}>1967</span>
        </p>
        <div
          data-h-ruler
          className="mx-auto mt-4 h-5 max-w-none [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.45)_0_1px,transparent_1px_14px),repeating-linear-gradient(90deg,rgba(255,255,255,0.8)_0_1px,transparent_1px_70px)] [background-size:70px_40%,70px_100%] bg-bottom bg-repeat-x"
        />
      </div>

      {/* photos at their real proportions, same height */}
      <div className="mx-auto mt-16 max-w-7xl px-6 lg:mt-24">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div data-h-photo className="relative overflow-hidden bg-neutral-700 lg:basis-0" style={{ flexGrow: 900 / 1309, aspectRatio: 900 / 1309 }}>
            <div data-h-img className="absolute inset-0">
              <Image src={img("inicio/abuelo-y-papa.webp")} alt="Fundadores de Tarraula, estudio familiar de diseño de interiores en El Salvador" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div data-h-photo className="relative overflow-hidden bg-neutral-700 lg:basis-0" style={{ flexGrow: 1920 / 1280, aspectRatio: 1920 / 1280 }}>
            <div data-h-img className="absolute inset-0">
              <Image src={img("proyectos/2.webp")} alt="Proyecto de diseño de interiores realizado por Tarraula" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>

        {/* stats + CTA */}
        <div className="mt-16 grid items-end gap-10 pb-24 lg:mt-24 lg:grid-cols-12 lg:pb-32">
          <dl data-h-stats className="grid grid-cols-2 gap-x-8 gap-y-10 lg:col-span-9 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} data-h-stat>
                <span data-h-stat-line className="mb-5 block h-px w-full bg-white/30" />
                <dd data-count={s.n} data-suffix={s.s} className="font-serif text-5xl leading-none text-primary-300 lg:text-6xl">
                  {s.n}
                  {s.s}
                </dd>
                <dt className="mt-3 text-sm text-on-dark/70">{s.l}</dt>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-3 lg:justify-self-end">
            <Button href="/nuestra-empresa" data-magnetic arrow>
              Conoce nuestro equipo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

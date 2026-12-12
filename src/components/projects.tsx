"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowTile } from "@/components/button";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const img = (p: string) => `https://tarraula.us/images/proyectos/${p}`;

// Proyectos reales de tarraula.us. ratio = ancho/alto real de la foto (sin recortes).
const projects = [
  { slug: "villas-del-norte", name: "Villas del Norte", place: "El Escalón", src: "villas-del-norte/despues/1.webp", ratio: 1920 / 1077 },
  { slug: "apartamento-nest", name: "Apartamento Nest", place: "San Benito", src: "apartamento-nest/despues/1.webp", ratio: 1920 / 1440 },
  { slug: "villa-albe", name: "Villa Albe", place: "Cala Ambolo", src: "villa-albe/1.webp", ratio: 1920 / 1280 },
  { slug: "rancho-amatecampo", name: "Rancho Amatecampo", place: "Amatecampo", src: "rancho-amatecampo/1.webp", ratio: 1920 / 1080 },
  { slug: "villa-vivelsu", name: "Villa Vivelsu", place: "La Vinya", src: "villa-vivelsu/1.webp", ratio: 1920 / 1280 },
  { slug: "oceana", name: "Oceana", place: "Costa Real", src: "oceana/1.webp", ratio: 1920 / 1080 },
];

const pad = (n: number) => String(n).padStart(2, "0");

export function Projects() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);

        const move = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            scrub: 0.8,
            start: "top top",
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (counter.current) counter.current.textContent = pad(Math.min(projects.length, Math.floor(self.progress * projects.length) + 1));
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-p-card]").forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0.25, y: 40 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: move, start: "left 100%", end: "left 72%", scrub: true },
            },
          );
          const photo = card.querySelector("[data-p-img]");
          if (!photo) return;
          gsap.fromTo(
            photo,
            { scale: 1.25 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: move, start: "left 100%", end: "left 40%", scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-foreground text-on-dark">
      <div className="flex min-h-screen flex-col justify-center py-20 lg:h-screen lg:py-0">
        {/* header */}
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 px-6 lg:pb-10">
          <div>
            <p className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.3em] text-primary-300">
              <span className="h-px w-8 bg-primary-300" />
              Portfolio
            </p>
            <h2 data-split className="mt-4 font-serif text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.03] tracking-tight">
              Proyectos{" "}
              <span className="relative inline-block border border-primary-300/70 px-[0.18em]">
                {["-left-[0.28rem] -top-[0.28rem]", "-right-[0.28rem] -top-[0.28rem]", "-bottom-[0.28rem] -left-[0.28rem]", "-bottom-[0.28rem] -right-[0.28rem]"].map((c) => (
                  <span key={c} aria-hidden className={`absolute size-[0.5rem] border border-primary-300 bg-foreground ${c}`} />
                ))}
                <em className="text-primary-300">recientes</em>
              </span>
            </h2>
          </div>

          <div className="hidden w-64 lg:block">
            <p className="flex items-baseline justify-end gap-2 font-serif">
              <span ref={counter} className="text-5xl leading-none">01</span>
              <span className="text-on-dark/50">/ {pad(projects.length)}</span>
            </p>
            <span className="mt-3 block h-px w-full bg-white/20">
              <span ref={bar} className="block h-full origin-left scale-x-0 bg-primary-300" />
            </span>
          </div>
        </div>

        {/* track */}
        <div className="mt-10 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:mt-0 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
          <div
            ref={track}
            className="flex w-max items-start gap-6 [--h:min(48vh,26rem)] lg:gap-10 lg:[--h:min(54vh,34rem)] lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-[10vw]"
          >
            {projects.map((p, i) => (
              <Link key={p.slug} href={`/proyectos/${p.slug}`} data-p-card className="group block shrink-0 snap-start">
                <div
                  className="relative overflow-hidden bg-neutral-700"
                  style={{ height: "var(--h)", width: `calc(var(--h) * ${p.ratio})` }}
                >
                  <div data-p-img className="absolute inset-0">
                    <Image
                      src={img(p.src)}
                      alt={`Proyecto de diseño de interiores ${p.name}, ${p.place}`}
                      fill
                      sizes="(min-width:1024px) 60vw, 80vw"
                      className="object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <ArrowTile className="absolute right-4 top-4 -translate-y-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                </div>
                <div className="mt-5 flex items-baseline gap-4 border-t border-white/25 pt-4">
                  <span className="font-serif text-sm text-primary-300">{pad(i + 1)}</span>
                  <p className="font-serif text-2xl leading-tight lg:text-3xl">{p.name}</p>
                  <p className="ml-auto text-sm text-on-dark/60">{p.place}</p>
                </div>
              </Link>
            ))}

            {/* final card */}
            <Link
              href="/proyectos"
              data-p-card
              className="group flex shrink-0 flex-col justify-between border border-white/25 p-8 transition hover:border-primary-300"
              style={{ height: "calc(var(--h) + 5.5rem)", width: "min(22rem, 75vw)" }}
            >
              <p className="font-serif text-4xl leading-tight">
                Mira los <em className="text-primary-300">16 proyectos</em>
              </p>
              <span aria-hidden className="grid size-16 place-items-center self-end bg-primary-500 text-2xl text-white transition group-hover:bg-primary-600">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

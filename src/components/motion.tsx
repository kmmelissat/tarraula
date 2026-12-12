"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Global motion layer. Add data attributes in markup:
 *  data-hero-*        hero intro timeline
 *  data-split         headline line-mask reveal (on scroll)
 *  data-reveal        fade/slide up on scroll
 *  data-stagger       children reveal one after another
 *  data-clip          image wrapper revealed with a clip-path wipe
 *  data-parallax      inner image drifting on scroll (needs overflow-hidden parent)
 *  data-count="200"   number counting up (data-suffix="+")
 *  data-magnetic      button follows the cursor slightly
 */
export function Motion() {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ── Smooth scroll ──
        const lenis = new Lenis({ lerp: 0.09 });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // ── Hero intro ──
        const hero = gsap.timeline({ defaults: { ease: "power4.out" } });
        hero
          .from("[data-hero-header]", { y: -30, autoAlpha: 0, duration: 1 }, 0.2)
          .from("[data-hero-img]", { scale: 1.25, duration: 2.4, ease: "power3.out" }, 0.3)
          .from("[data-hero-eyebrow]", { y: 20, autoAlpha: 0, duration: 0.9 }, 0.6)
          .from("[data-hero-line]", { scaleX: 0, duration: 1, ease: "expo.out" }, 0.7)
;

        document.fonts.ready.then(() => {
          const h1 = document.querySelector("[data-hero-title]");
          if (!h1) return;
          SplitText.create(h1, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              hero.from(self.lines, { yPercent: 110, duration: 1.3, stagger: 0.12, ease: "power4.out" }, 0.7),
          });
        });

        hero
          .from("[data-grid-col]", { scaleY: 0, duration: 1.6, stagger: 0.12, ease: "expo.out" }, 0.2)
          .from("[data-grid-row]", { scaleX: 0, duration: 1.6, ease: "expo.out" }, 0.2);

        hero.from("[data-hero-rotator]", { y: 30, autoAlpha: 0, duration: 1.1, ease: "power4.out" }, 0.85);

        // Rotating words: one slides out, the next slides in
        const words = gsap.utils.toArray<HTMLElement>("[data-rotator-word]");
        if (words.length > 1) {
          gsap.set(words.slice(1), { yPercent: 110, opacity: 1 });
          const rot = gsap.timeline({ repeat: -1, delay: 2.1, defaults: { duration: 0.85, ease: "power3.inOut" } });
          words.forEach((w, i) => {
            const next = words[(i + 1) % words.length];
            rot
              .to(w, { yPercent: -110 }, "+=1.2")
              .fromTo(next, { yPercent: 110 }, { yPercent: 0, immediateRender: false }, "<");
          });
        }

        hero
          .from("[data-hero-body]", { y: 24, autoAlpha: 0, duration: 1 }, 1.3)
          .from("[data-hero-cta]", { y: 24, autoAlpha: 0, duration: 1 }, 1.45);

        // Curtain: hero stays pinned, dims and recedes while the next section slides over it
        const curtain = { trigger: "[data-hero-cover]", start: "top bottom", end: "top top", scrub: true };
        gsap.to("[data-hero-veil]", { opacity: 0.75, ease: "none", scrollTrigger: curtain });
        gsap.to("[data-hero-content]", { y: -90, opacity: 0.2, ease: "none", scrollTrigger: curtain });
        gsap.to("[data-hero-img]", { yPercent: 3, ease: "none", scrollTrigger: curtain });
        gsap.to("[data-hero-grid]", { opacity: 0, ease: "none", scrollTrigger: curtain });

        // ── Headline line reveals ──
        document.fonts.ready.then(() => {
          gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 110,
                  duration: 1.1,
                  stagger: 0.1,
                  ease: "power4.out",
                  scrollTrigger: { trigger: el, start: "top 85%", once: true },
                }),
            });
          });
        });

        // ── Testimonial photos: wipe up, image settles, summary follows ──
        const row = document.querySelector("[data-t-row]");
        if (row) {
          const cards = gsap.utils.toArray<HTMLElement>("[data-t-card]");
          const imgs = gsap.utils.toArray<HTMLElement>("[data-t-img]");
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 80%", once: true } });
          tl.fromTo(cards, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, stagger: 0.18, ease: "expo.inOut" }, 0)
            .from(imgs, { scale: 1.4, duration: 2, stagger: 0.18, ease: "power3.out" }, 0)
            .from("[data-t-summary]", { y: 30, autoAlpha: 0, duration: 1, ease: "power3.out" }, 0.9);
        }

        // ── Fade / slide up ──
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }),
        );

        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) =>
          gsap.from(el.children, {
            y: 50,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }),
        );

        // ── Image clip wipe ──
        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) =>
          gsap.fromTo(
            el,
            { clipPath: "inset(12% 12% 12% 12%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 95%", end: "top 40%", scrub: true },
            },
          ),
        );

        // ── Parallax ──
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) =>
          gsap.fromTo(
            el,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          ),
        );

        // ── Footer wordmark drifts sideways with scroll ──
        const mark = document.querySelector("[data-footer-mark]");
        if (mark) {
          gsap.fromTo(
            mark,
            { xPercent: 0 },
            { xPercent: -38, ease: "none", scrollTrigger: { trigger: mark, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }

        // ── Counters ──
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const obj = { v: 0 };
          gsap.to(obj, {
            v: end,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => (el.textContent = Math.round(obj.v) + suffix),
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
          });
        });

        // ── Magnetic buttons ──
        const cleanups: (() => void)[] = [];
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
          const move = (e: MouseEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("mousemove", move);
          el.addEventListener("mouseleave", leave);
          cleanups.push(() => {
            el.removeEventListener("mousemove", move);
            el.removeEventListener("mouseleave", leave);
          });
        });

        return () => {
          cleanups.forEach((c) => c());
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      });
    },
    {},
  );

  return null;
}

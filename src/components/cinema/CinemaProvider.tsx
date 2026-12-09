"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const CinemaBackdrop = dynamic(
  () => import("./CinemaBackdrop").then((mod) => mod.CinemaBackdrop),
  { ssr: false }
);

export function CinemaProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Smooth camera scroll via Lenis synced with GSAP ScrollTrigger
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Route choreography: filmic scene cut + opening title & scroll reveals
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    // Brief reel-cut cross-dissolve on route transitions (skip initial load)
    if (firstRender.current) {
      firstRender.current = false;
    } else if (curtainRef.current) {
      gsap.fromTo(
        curtainRef.current,
        { opacity: 0.55 },
        { opacity: 0, duration: 0.42, ease: "power2.out" }
      );
    }

    const ctx = gsap.context(() => {
      const titles = gsap.utils.toArray<HTMLElement>("[data-cinema='title']");
      if (titles.length) {
        gsap.from(titles, {
          y: 26,
          opacity: 0,
          duration: 0.78,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      const reveals = gsap.utils.toArray<HTMLElement>("[data-cinema='reveal']");
      reveals.forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.68,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      const rows = gsap.utils.toArray<HTMLElement>(".post-row, .comment-row");
      if (rows.length) {
        gsap.from(rows, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: rows[0],
            start: "top 88%",
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [pathname]);

  return (
    <>
      <CinemaBackdrop />
      <div ref={curtainRef} className="cinema-curtain" aria-hidden="true" />
      <div className="cinema-letterbox cinema-letterbox--top" aria-hidden="true" />
      <div className="cinema-letterbox cinema-letterbox--bottom" aria-hidden="true" />
      {children}
    </>
  );
}

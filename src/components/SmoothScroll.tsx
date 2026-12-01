"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Moves keyboard focus to an anchor target that opted in with tabIndex (e.g. <main id="konten">). */
function focusAnchorTarget(element: HTMLElement) {
  if (element.hasAttribute("tabindex")) element.focus({ preventScroll: true });
}

export default function SmoothScroll() {
  useEffect(() => {
    // Respect the OS "reduce motion" setting: native scrolling, no parallax.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const handleNativeAnchor = (e: MouseEvent) => {
        const href = (e.target as HTMLElement)?.closest("a")?.getAttribute("href");
        if (!href || !href.startsWith("#") || href.length < 2) return;
        const element = document.querySelector<HTMLElement>(href);
        if (element) focusAnchorTarget(element);
      };
      document.addEventListener("click", handleNativeAnchor);
      return () => document.removeEventListener("click", handleNativeAnchor);
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Smooth scroll for anchor navigation links (e.g. #layanan, #produk)
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const element = document.querySelector<HTMLElement>(href);
        if (element) {
          e.preventDefault();
          lenis.scrollTo(element, { offset: -70, duration: 1.2 });
          focusAnchorTarget(element);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    const ctx = gsap.context(() => {
      // HYDRA showcase: subtle image scale while the section scrolls through.
      if (document.getElementById("produk")) {
        gsap.fromTo(
          "#produk img",
          { scale: 0.95 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#produk",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    });

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      ctx.revert();
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return null;
}

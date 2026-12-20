"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Scroll suave con Lenis. No se activa si el sistema pide movimiento reducido. */
export function SmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -8 },
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onChange = () => {
      if (mq.matches) lenis.destroy();
    };
    mq.addEventListener("change", onChange);

    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", onChange);
      lenis.destroy();
    };
  }, []);

  return null;
}

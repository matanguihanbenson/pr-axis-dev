"use client";

import { useEffect } from "react";

// Track a mouse only inside a lit surface. Keyboard and touch don't need a
// pointer position, and changing motion preferences takes effect immediately.
export function SurfaceLight() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const surfaces = document.querySelectorAll<HTMLElement>(
      ".portfolio li, .walkthrough, .service-detail .service-art, .offering .service-art",
    );
    const paths = document.querySelectorAll(
      ".light-path, .signal, .chapter-title .kicker",
    );
    const observe = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-lit", "");
            observe.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.4 },
    );
    let frame = 0;
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || frame) return;
      const surface = event.currentTarget as HTMLElement;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = surface.getBoundingClientRect();
        if (!box.width || !box.height) return;
        const x = Math.max(
          0,
          Math.min(1, (event.clientX - box.left) / box.width),
        );
        const y = Math.max(
          0,
          Math.min(1, (event.clientY - box.top) / box.height),
        );
        surface.style.setProperty("--light-x", x * 100 + "%");
        surface.style.setProperty("--light-y", y * 100 + "%");
        surface.style.setProperty("--incline", (x - 0.5) * 7 + "deg");
        surface.style.setProperty("--rise", (0.5 - y) * 7 + "deg");
      });
    }
    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      observe.disconnect();
      surfaces.forEach((el) => {
        el.removeEventListener("pointermove", move);
        for (const name of ["--light-x", "--light-y", "--incline", "--rise"])
          el.style.removeProperty(name);
      });
    }
    function setup() {
      clear();
      if (!motion.matches) return;
      paths.forEach((el) => observe.observe(el));
      if (fine.matches)
        surfaces.forEach((el) =>
          el.addEventListener("pointermove", move, { passive: true }),
        );
    }
    setup();
    motion.addEventListener("change", setup);
    fine.addEventListener("change", setup);
    return () => {
      motion.removeEventListener("change", setup);
      fine.removeEventListener("change", setup);
      clear();
    };
  }, []);
  return null;
}

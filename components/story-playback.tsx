"use client";
import { useEffect } from "react";

// One observer and one queue for the entire page. CSS owns interpolation and
// keeps the exact elapsed time while paused. Other scenes show their result.
export function StoryPlayback() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const banner = document.querySelector<HTMLElement>(".assembly");
    const scenes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scene]"),
    );
    const visible = new Set<HTMLElement>();
    const finished = new Set<HTMLElement>();
    let current: HTMLElement | undefined;

    function update() {
      const enabled = !document.hidden && !reduce.matches;
      const hero = banner !== null && visible.has(banner);
      banner?.toggleAttribute("data-playing", enabled && hero);
      if (reduce.matches) {
        banner?.removeAttribute("data-story");
        for (const scene of scenes) {
          scene.removeAttribute("data-story");
          scene.removeAttribute("data-playing");
        }
        current = undefined;
        finished.clear();
        return;
      }
      if (hero) banner.setAttribute("data-story", "");
      if (current && (!enabled || hero || !visible.has(current))) {
        current.removeAttribute("data-playing");
        current = undefined;
      }
      if (!enabled || hero || current) return;
      current = scenes.find(
        (scene) => visible.has(scene) && !finished.has(scene),
      );
      if (current) {
        current.setAttribute("data-story", "");
        current.setAttribute("data-playing", "");
      }
    }

    function complete(event: AnimationEvent) {
      if (
        event.animationName !== "mini-clock" ||
        event.target !== current ||
        !current
      )
        return;
      current.removeAttribute("data-playing");
      current.removeAttribute("data-story");
      finished.add(current);
      current = undefined;
      update();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const item = entry.target as HTMLElement;
          if (
            entry.isIntersecting &&
            (item === banner || entry.intersectionRatio >= 0.4)
          )
            visible.add(item);
          else visible.delete(item);
          if (!entry.isIntersecting) finished.delete(item);
        }
        update();
      },
      { threshold: [0, 0.4] },
    );
    if (banner) observer.observe(banner);
    scenes.forEach((scene) => observer.observe(scene));
    document.addEventListener("animationend", complete);
    document.addEventListener("visibilitychange", update);
    reduce.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("animationend", complete);
      document.removeEventListener("visibilitychange", update);
      reduce.removeEventListener("change", update);
      for (const el of [banner, ...scenes]) {
        if (!el) continue;
        el.removeAttribute("data-story");
        el.removeAttribute("data-playing");
      }
    };
  }, []);
  return null;
}

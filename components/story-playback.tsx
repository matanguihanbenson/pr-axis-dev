"use client";
import { useEffect } from "react";
import { createCrmFilm } from "./crm-film-motion";

// Share one visibility queue between the banner, CRM film and short examples.
// Each player keeps its own clock when another scene takes the foreground.
export function StoryPlayback() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const banner = document.querySelector<HTMLElement>(".assembly");
    const scenes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scene]"),
    );
    const film = scenes.find((scene) => scene.dataset.scene === "crm-tour");
    let tour: ReturnType<typeof createCrmFilm> | undefined;
    const visible = new Set<HTMLElement>();
    const finished = new Set<HTMLElement>();
    let current: HTMLElement | undefined;

    function reset() {
      tour?.cancel();
      tour = undefined;
      banner?.removeAttribute("data-story");
      banner?.removeAttribute("data-playing");
      for (const scene of scenes) {
        scene.removeAttribute("data-story");
        scene.removeAttribute("data-playing");
      }
      current = undefined;
      finished.clear();
    }

    function update() {
      if (reduce.matches) return reset();
      const enabled = !document.hidden;
      const showFilm = film && visible.has(film);
      const hero = banner !== null && visible.has(banner) && !showFilm;
      if (
        current &&
        (!enabled ||
          hero ||
          !visible.has(current) ||
          (showFilm && current !== film))
      ) {
        if (current === film) tour?.pause();
        current.removeAttribute("data-playing");
        current = undefined;
      }
      banner?.toggleAttribute("data-playing", enabled && hero);
      if (hero) banner.setAttribute("data-story", "");
      if (!enabled || hero || current) return;
      current = scenes.find(
        (scene) => visible.has(scene) && !finished.has(scene),
      );
      if (!current) return;
      current.setAttribute("data-story", "");
      current.setAttribute("data-playing", "");
      if (current === film) {
        tour ??= createCrmFilm(film);
        tour.play();
      }
    }

    function complete(scene: HTMLElement) {
      scene.removeAttribute("data-playing");
      scene.removeAttribute("data-story");
      finished.add(scene);
      if (current === scene) current = undefined;
      update();
    }

    function miniEnd(event: AnimationEvent) {
      if (
        event.animationName === "mini-clock" &&
        current &&
        event.target === current
      )
        complete(current);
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
    document.addEventListener("animationend", miniEnd);
    document.addEventListener("visibilitychange", update);
    reduce.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("animationend", miniEnd);
      document.removeEventListener("visibilitychange", update);
      reduce.removeEventListener("change", update);
      reset();
    };
  }, []);
  return null;
}

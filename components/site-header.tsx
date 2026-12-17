"use client";

import { StudioLogo } from "@/components/studio-logo";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "./symbol";

import { navigation } from "@/lib/workspace";

export function SiteHeader() {
  const path = usePathname();
  const home = path === "/" ? "" : "/";
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = [...navigation, ["contact"]].map(([id]) =>
      document.getElementById(id),
    );
    const track = () => {
      header.current?.toggleAttribute("data-scrolled", window.scrollY > 12);
      const current = sections
        .filter((s) => s && s.getBoundingClientRect().top < 140)
        .pop();
      setActive(current?.id ?? "");
    };
    track();
    const resize = () => {
      if (window.innerWidth > 900) setOpen(false);
      track();
    };
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", resize);
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
    };
  }, [open]);

  return (
    <header
      className="site-header"
      ref={header}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <section className="page-shell site-header__inner">
        <a className="wordmark" href={home || "#top"}>
          <StudioLogo />
        </a>
        <section className="site-header__actions">
          <a
            className="nav-cta"
            href={path === "/contact" ? "#inquiry" : home + "#contact"}
          >
            Talk to us <Icon name="up" size={16} />
          </a>
          <button
            className="menu-toggle"
            ref={button}
            aria-controls="navigation"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </section>
        <nav
          className="site-nav"
          id="navigation"
          aria-label="Main"
          data-expanded={open}
        >
          {navigation.map(([id, label]) => (
            <a
              key={id}
              href={home && id !== "faq" ? "/" + id : home + "#" + id}
              aria-current={
                path === "/" + id
                  ? "page"
                  : path.startsWith("/" + id + "/") || active === id
                    ? "location"
                    : undefined
              }
            >
              {label}
            </a>
          ))}
        </nav>
      </section>
    </header>
  );
}

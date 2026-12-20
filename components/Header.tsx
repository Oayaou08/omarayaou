"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { nav } from "@/lib/content";
import { site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const firstLink = useRef<HTMLAnchorElement | null>(null);
  const toggle = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggle.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("lenis-stopped");
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("lenis-stopped");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-bone focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Saltar al contenido
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
          solid && !open ? "bg-ink/70 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[110rem] items-center justify-between px-5 py-4 sm:px-10 sm:py-5">
          <a href="#inicio" className="display text-2xl tracking-[0.18em]" aria-label={`${site.name}, ir al inicio`}>
            {site.name}
          </a>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-principal"
            className="eyebrow group flex items-center gap-3 py-2"
          >
            <span>{open ? "Cerrar" : "Menú"}</span>
            <span aria-hidden className="relative block h-3 w-7">
              <span
                className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-cine ${
                  open ? "top-1/2 rotate-45" : "top-0 group-hover:w-5"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-cine ${
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="menu-principal"
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-ink px-5 transition-[opacity,visibility] duration-700 ease-cine sm:px-10 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Secciones">
          <ul className="mx-auto max-w-[110rem]">
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <a
                  ref={i === 0 ? firstLink : undefined}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className={`display block py-1.5 text-[clamp(2.2rem,7vw,5.5rem)] transition-all duration-700 ease-cine hover:translate-x-3 hover:text-clay ${
                    open ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

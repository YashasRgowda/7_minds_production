"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

type SiteState = {
  loaded: boolean;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
};

const SiteContext = createContext<SiteState | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}

const MIN_LOADER_MS = 1700;
const MAX_LOADER_MS = 4500;

/**
 * Owns page-level state: the preloader and the mobile menu.
 * Mirrors them onto <body> classes so plain CSS / Tailwind variants
 * (`loaded:`, `menu-open:`) can react without prop drilling.
 */
export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpenState] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minTime = new Promise((r) => setTimeout(r, reduce ? 0 : MIN_LOADER_MS));
    const pageReady = new Promise((r) => {
      if (document.readyState === "complete") r(null);
      else window.addEventListener("load", () => r(null), { once: true });
    });
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setLoaded(true);
    };
    Promise.all([minTime, pageReady]).then(finish);
    const fallback = setTimeout(finish, MAX_LOADER_MS);
    return () => clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    document.body.classList.add("is-loaded");
    const t = setTimeout(() => document.body.classList.remove("is-loading"), 900);
    return () => clearTimeout(t);
  }, [loaded]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpenState(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const setMenuOpen = useCallback((open: boolean) => setMenuOpenState(open), []);

  return <SiteContext value={{ loaded, menuOpen, setMenuOpen }}>{children}</SiteContext>;
}

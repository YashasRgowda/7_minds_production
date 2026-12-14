"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { menuLinks, navLeft, navRight, site } from "@/lib/content";
import { img } from "@/lib/images";
import { useSite } from "./site-provider";
import { Logo } from "./ui";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

export function Header() {
  const { menuOpen, setMenuOpen } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const menuOpenRef = useRef(menuOpen);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const pastHero = y > window.innerHeight * 0.9;
      setScrolled(y > 60);
      if (pastHero && y > lastY.current + 4 && !menuOpenRef.current) setHidden(true);
      else if (y < lastY.current - 4 || !pastHero) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled && !menuOpen;

  return (
    <>
      <header
        id="top"
        className={[
          "fixed inset-x-0 top-0 z-100 grid grid-cols-[1fr_auto_1fr] items-center px-pad",
          "transition-[background,color,padding,box-shadow,transform] duration-600 ease-lux",
          solid
            ? "bg-ivory/94 py-[0.9rem] text-ink shadow-[0_1px_0_var(--color-line)] backdrop-blur-[10px]"
            : "py-[1.1rem] md:py-[1.6rem]",
          menuOpen ? "text-ink" : solid ? "" : "text-white",
          hidden ? "-translate-y-full" : "",
        ].join(" ")}
      >
        <nav aria-label="Primary" className="hidden gap-[clamp(1.2rem,2.4vw,2.6rem)] lg:flex">
          {navLeft.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="col-start-2">
          <Logo />
        </div>

        <nav aria-label="Secondary" className="hidden items-center justify-end gap-[clamp(1.2rem,2.4vw,2.6rem)] lg:flex">
          {navRight.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
          <a
            href="#enquire"
            className="border border-current px-[1.2rem] py-[0.55rem] text-label tracking-label uppercase transition-colors duration-500 hover:bg-current/10"
          >
            Enquire
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="menu"
          className="relative z-120 col-start-3 h-5 w-[34px] justify-self-end lg:hidden"
        >
          <span
            className={`absolute inset-x-0 h-px bg-current transition-all duration-500 ease-lux ${menuOpen ? "top-[10px] rotate-45" : "top-[5px]"}`}
          />
          <span
            className={`absolute inset-x-0 h-px bg-current transition-all duration-500 ease-lux ${menuOpen ? "top-[10px] -rotate-45" : "top-[14px]"}`}
          />
        </button>
      </header>

      {/* Full-screen menu (tablet & mobile) */}
      <div
        id="menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={[
          "fixed inset-0 z-90 grid grid-cols-1 bg-ivory md:grid-cols-[0.8fr_1fr]",
          "transition-[clip-path] duration-900 ease-curtain",
          menuOpen ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]",
        ].join(" ")}
      >
        <div className="relative hidden md:block">
          <Image src={img.brideGold} alt="" fill sizes="40vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center px-pad pt-24 pb-10">
          <nav>
            {menuLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: menuOpen ? `${0.35 + i * 0.07}s` : "0s" }}
                className="menu-link flex items-baseline gap-[1.2rem] font-display text-[clamp(1.9rem,7vw,3.2rem)] leading-[1.35] uppercase hover:text-gold"
              >
                <i className="w-[1.6rem] font-serif text-[0.9rem] text-gold">{ROMAN[i]}</i>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-12 flex gap-8 text-[0.7rem] tracking-[0.28em] text-muted uppercase">
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <a href={site.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

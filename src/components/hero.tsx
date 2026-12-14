"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/content";
import { useSite } from "./site-provider";

const SLIDE_MS = 6000;
const pad = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  const { loaded } = useSite();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!loaded) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [loaded]);

  return (
    <section aria-label="Introduction" className="relative h-svh min-h-[560px] overflow-hidden bg-[#111] text-white">
      {heroSlides.map((s, i) => (
        <div key={i} className={`hero-slide absolute inset-0 ${i === index ? "is-active" : ""}`}>
          <Image
            src={s.src}
            alt={i === index ? s.alt : ""}
            fill
            sizes="100vw"
            quality={80}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            className="object-cover"
          />
        </div>
      ))}
      <div className="hero-veil absolute inset-0" />

      <div className="absolute bottom-14 left-0 max-w-[900px] px-pad text-left md:bottom-[clamp(4.5rem,11vh,7.5rem)]">
        <p className="mb-[1.4rem] text-[0.62rem] tracking-[0.24em] text-white/85 uppercase opacity-0 transition-opacity delay-600 duration-1400 ease-lux loaded:opacity-100 md:text-[0.7rem] md:tracking-eyebrow">
          Luxury Wedding Photography &amp; Films
        </p>
        <h1 className="font-display text-[clamp(2.5rem,5.6vw,5.4rem)] leading-[1.04] font-normal tracking-[-0.005em]">
          <span className="mask-line">
            <span>Magical weddings,</span>
          </span>
          <span className="mask-line">
            <span>
              <em className="font-serif font-light tracking-normal italic">made with love</em>
            </span>
          </span>
        </h1>
        <p className="mt-[1.6rem] text-[0.62rem] tracking-[0.26em] text-white/80 uppercase opacity-0 transition-opacity delay-600 duration-1400 ease-lux loaded:opacity-100 md:text-label md:tracking-wide-xl">
          Bengaluru &nbsp;·&nbsp; Available Worldwide
        </p>
      </div>

      {/* Slide counter with progress bar */}
      <div className="absolute right-[calc(var(--spacing-pad)+3rem)] bottom-[2.4rem] hidden items-center gap-[0.9rem] font-serif text-[0.95rem] tracking-[0.1em] md:flex">
        <span>{pad(index + 1)}</span>
        <span className="relative h-px w-[70px] overflow-hidden bg-white/30">
          {loaded && <span key={index} className="progress-run absolute inset-0 origin-left scale-x-0 bg-white" />}
        </span>
        <span>{pad(heroSlides.length)}</span>
      </div>

      <a
        href="#intro"
        aria-label="Scroll down"
        className="absolute bottom-[1.6rem] left-1/2 hidden -translate-x-1/2 flex-col items-center gap-[0.6rem] pl-[0.4em] text-[0.58rem] tracking-[0.4em] uppercase md:flex"
      >
        <span>Scroll</span>
        <i className="relative h-[38px] w-px overflow-hidden bg-white/35 after:absolute after:-top-[40%] after:left-0 after:h-[40%] after:w-px after:animate-drip after:bg-white after:content-['']" />
      </a>
    </section>
  );
}

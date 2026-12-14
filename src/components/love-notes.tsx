"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { notes } from "@/lib/content";
import { img } from "@/lib/images";
import { Reveal } from "./reveal";
import { SectionHead } from "./ui";

const AUTOPLAY_MS = 8000;
const pad = (n: number) => String(n).padStart(2, "0");

export function LoveNotes() {
  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0); // bumps on manual navigation to restart autoplay

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % notes.length), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [tick]);

  const go = (step: number) => {
    setIndex((i) => (i + step + notes.length) % notes.length);
    setTick((t) => t + 1);
  };

  const ctrl =
    "h-[46px] w-[46px] rounded-full border border-ink transition-colors duration-400 hover:bg-ink hover:text-ivory";

  return (
    <section id="love-notes" className="px-pad pb-[clamp(5rem,11vw,9rem)]">
      <SectionHead eyebrow="Love Notes" title="Kind Words" />
      <Reveal className="mx-auto grid max-w-[1180px] grid-cols-1 md:min-h-[560px] md:grid-cols-[1.25fr_1fr]">
        <div className="relative flex flex-col justify-center bg-cream p-[clamp(2.5rem,5vw,5rem)] before:absolute before:top-[1.4rem] before:left-[clamp(1.5rem,3vw,3rem)] before:font-serif before:text-[9rem] before:leading-none before:text-gold/25 before:content-['“']">
          <div className="grid" aria-live="polite">
            {notes.map((n, i) => (
              <article
                key={n.name}
                aria-hidden={i !== index}
                className={`col-start-1 row-start-1 transition-[opacity,transform] duration-800 ease-lux ${
                  i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
                }`}
              >
                <p className="font-serif text-[clamp(1.15rem,1.7vw,1.45rem)] leading-[1.6] text-ink-soft">“{n.text}”</p>
                <h3 className="mt-[1.6rem] font-display text-[1.15rem] font-normal tracking-[0.04em]">{n.name}</h3>
              </article>
            ))}
          </div>
          <div className="mt-[2.4rem] flex items-center gap-[1.4rem]">
            <button type="button" aria-label="Previous review" onClick={() => go(-1)} className={ctrl}>
              ←
            </button>
            <span className="font-serif text-base text-muted">
              <b className="font-normal text-ink">{pad(index + 1)}</b> / {pad(notes.length)}
            </span>
            <button type="button" aria-label="Next review" onClick={() => go(1)} className={ctrl}>
              →
            </button>
          </div>
          <p className="mt-[1.4rem] text-[0.64rem] tracking-label text-gold uppercase">★★★★★ &nbsp;Google Reviews</p>
        </div>
        <div className="relative -order-1 aspect-4/3 overflow-hidden md:order-0 md:aspect-auto">
          <Image
            src={img.gardenEmbrace}
            alt="Couple embracing in a garden"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </Reveal>
    </section>
  );
}

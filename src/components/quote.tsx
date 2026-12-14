"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { img } from "@/lib/images";
import { Reveal } from "./reveal";

/** Full-bleed philosophy quote with a slow parallax background. */
export function Quote() {
  const section = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const s = section.current;
      const b = bg.current;
      if (!s || !b) return;
      const r = s.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) {
        const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        b.style.transform = `translate3d(0, ${p * -12}%, 0)`;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={section}
      aria-label="Philosophy"
      className="relative grid h-[clamp(520px,90vh,900px)] place-items-center overflow-hidden text-center text-white after:absolute after:inset-0 after:bg-[rgb(15_12_10/0.55)] after:content-['']"
    >
      <div ref={bg} className="absolute inset-x-0 -inset-y-[15%] will-change-transform">
        <Image src={img.sangeetSpin} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <Reveal as="blockquote" className="relative z-2 px-pad">
        <p className="font-display text-[clamp(1.8rem,4.2vw,3.6rem)] leading-[1.2]">
          “We don&apos;t direct your day.
          <br />
          We <em className="font-serif font-light italic">document</em> it, and make it timeless.”
        </p>
        <cite className="mt-8 block text-label tracking-[0.4em] text-white/80 not-italic uppercase">Sachin, Founder</cite>
      </Reveal>
    </section>
  );
}

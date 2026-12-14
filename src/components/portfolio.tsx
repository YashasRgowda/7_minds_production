"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { filters, gallery, type Category, type GalleryItem } from "@/lib/content";
import { SectionHead } from "./ui";
import { Reveal } from "./reveal";

const pad = (n: number) => String(n).padStart(2, "0");

export function Portfolio() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [open, setOpen] = useState<number | null>(null); // index into `visible`
  const grid = useRef<HTMLDivElement>(null);

  const visible = filter === "all" ? gallery : gallery.filter((g) => g.cat === filter);

  // Staggered reveal for tiles as they scroll in (and again after each filter change)
  useEffect(() => {
    const tiles = Array.from(grid.current?.querySelectorAll<HTMLElement>(".tile") ?? []);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${(Number(el.dataset.i) % 3) * 0.12}s`;
          el.classList.add("is-in");
          io.unobserve(el);
        }),
      { threshold: 0.08 },
    );
    tiles.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [filter]);

  return (
    <section id="portfolio" className="mx-auto max-w-[calc(var(--container-site)+10rem)] px-pad py-[clamp(5rem,11vw,9rem)]">
      <SectionHead eyebrow="Portfolio" title="Frames We Love" />

      <Reveal
        role="tablist"
        aria-label="Filter portfolio"
        className="-mt-8 mb-12 flex flex-wrap justify-center gap-x-[2.2rem] gap-y-[0.4rem]"
      >
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={`border-b py-[0.4rem] text-label tracking-label uppercase transition-colors duration-300 hover:border-ink hover:text-ink ${
              filter === f.value ? "border-ink text-ink" : "border-transparent text-muted"
            }`}
          >
            {f.label}
          </button>
        ))}
      </Reveal>

      {/* key remounts the grid so tiles replay their entrance on every filter change */}
      <div key={filter} ref={grid} className="columns-1 gap-[14px] sm:columns-2 lg:columns-3">
        {visible.map((g, i) => (
          <figure
            key={g.alt}
            data-i={i}
            tabIndex={0}
            onClick={() => setOpen(i)}
            onKeyDown={(e) => e.key === "Enter" && setOpen(i)}
            className="tile group relative mb-[14px] cursor-zoom-in break-inside-avoid overflow-hidden"
          >
            <Image
              src={g.src}
              alt={g.alt}
              placeholder="blur"
              sizes="(min-width: 1080px) 33vw, (min-width: 520px) 50vw, 100vw"
              className="h-auto w-full transition-transform duration-1400 ease-lux group-hover:scale-104"
            />
          </figure>
        ))}
      </div>

      <Lightbox items={visible} index={open} onChange={setOpen} />
    </section>
  );
}

function Lightbox({
  items,
  index,
  onChange,
}: {
  items: GalleryItem[];
  index: number | null;
  onChange: (i: number | null) => void;
}) {
  const isOpen = index !== null;
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (step: number) => index !== null && onChange((index + step + items.length) % items.length),
    [index, items.length, onChange],
  );

  useEffect(() => {
    document.body.classList.toggle("lb-open", isOpen);
    if (!isOpen) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, go, onChange]);

  const item = index !== null ? items[index] : null;
  const btn = "absolute h-14 w-14 text-[1.6rem] text-white opacity-70 transition-opacity hover:opacity-100";

  return (
    <div
      role="dialog"
      aria-label="Image viewer"
      aria-hidden={!isOpen}
      inert={!isOpen}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className={`fixed inset-0 z-150 grid place-items-center bg-[rgb(14_12_10/0.96)] transition-[opacity,visibility] duration-500 ease-lux ${
        isOpen ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      {item && (
        <Image
          key={item.alt}
          src={item.src}
          alt={item.alt}
          sizes="88vw"
          quality={85}
          className="max-h-[86vh] w-auto max-w-[88vw] animate-fade-down object-contain"
          onClick={(e) => e.stopPropagation()}
        />
      )}
      <button ref={closeBtn} type="button" aria-label="Close" onClick={() => onChange(null)} className={`${btn} top-[1.2rem] right-[1.4rem] font-serif text-[2.4rem]!`}>
        ×
      </button>
      <button type="button" aria-label="Previous image" onClick={() => go(-1)} className={`${btn} top-1/2 left-[1.2rem] -translate-y-1/2`}>
        ←
      </button>
      <button type="button" aria-label="Next image" onClick={() => go(1)} className={`${btn} top-1/2 right-[1.2rem] -translate-y-1/2`}>
        →
      </button>
      {item && (
        <span className="absolute bottom-[1.6rem] left-1/2 -translate-x-1/2 font-serif tracking-[0.1em] text-white/70">
          {pad(index! + 1)} / {pad(items.length)}
        </span>
      )}
    </div>
  );
}

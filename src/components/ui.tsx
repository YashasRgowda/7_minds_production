import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/* Small typographic building blocks shared across sections. */

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-[1.4rem] font-sans text-[0.7rem] tracking-eyebrow text-gold uppercase ${className}`}>
      {children}
    </p>
  );
}

export function Display({
  children,
  as: Tag = "h2",
  className = "",
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag className={`font-display text-display font-normal tracking-[0.01em] uppercase ${className}`}>
      {children}
    </Tag>
  );
}

export function Script({
  children,
  small = false,
  className = "",
}: {
  children: ReactNode;
  small?: boolean;
  className?: string;
}) {
  return (
    <p className={`font-script ${small ? "text-script-sm text-gold" : "text-script text-ink"} ${className}`}>
      {children}
    </p>
  );
}

export function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal as="header" className="mb-[clamp(2.5rem,6vw,5rem)] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Display>{title}</Display>
    </Reveal>
  );
}

export function Logo({ align = "center", footer = false }: { align?: "center" | "start"; footer?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="7minds Production home"
      className={`flex flex-col leading-none ${align === "center" ? "items-center" : "items-start"}`}
    >
      <span
        className={`font-display tracking-[0.16em] ${footer ? "text-[2rem]" : "pl-[0.16em] text-[clamp(1.35rem,2vw,1.75rem)]"}`}
      >
        7MINDS
      </span>
      <span
        className={`mt-[0.45rem] text-[0.52rem] tracking-[0.62em] uppercase opacity-85 ${footer ? "" : "pl-[0.62em]"}`}
      >
        Production
      </span>
    </a>
  );
}

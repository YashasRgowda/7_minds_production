"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { serviceOptions, whatsappLink } from "@/lib/content";
import { img } from "@/lib/images";
import { Display, Eyebrow } from "./ui";

/** Enquiry form: builds a pre-filled WhatsApp message instead of posting to a server. */
export function Enquire() {
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState({ names: false, phone: false });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const names = get("names");
    const phone = get("phone");
    setInvalid({ names: !names, phone: !phone });
    if (!names || !phone) {
      setError("Please share your names and a phone number so we can reach you.");
      return;
    }
    setError("");

    const rawDate = get("date");
    const date = rawDate
      ? new Date(rawDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
      : "To be decided";
    const services = data.getAll("services").join(", ") || "Not sure yet";
    const story = get("message");

    const msg = [
      "Hello 7minds! We'd love to enquire about our wedding.",
      "",
      `Names: ${names}`,
      `Phone: ${phone}`,
      `Wedding date: ${date}`,
      `City / Venue: ${get("venue") || "To be decided"}`,
      `Interested in: ${services}`,
      ...(story ? ["", `Our story: ${story}`] : []),
    ].join("\n");

    window.open(whatsappLink(msg), "_blank", "noopener");
  }

  const bad = (k: keyof typeof invalid) => (invalid[k] ? "border-rouge!" : "");

  return (
    <section id="enquire" className="grid grid-cols-1 bg-cream md:grid-cols-[1fr_1.1fr]">
      <div className="relative min-h-[300px] md:min-h-[520px]">
        <Image src={img.heroMirror} alt="" fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover" />
      </div>
      <div className="px-[clamp(1.5rem,6vw,6rem)] py-[clamp(3rem,7vw,7rem)]">
        <Eyebrow>Begin your story</Eyebrow>
        <Display>
          Let&apos;s Create
          <br />
          Something Eternal
        </Display>
        <p className="mt-[1.4rem] mb-[2.4rem] text-ink-soft">
          Tell us a little about your celebration. We&apos;ll reply personally on WhatsApp.
        </p>

        <form onSubmit={onSubmit} noValidate className="grid gap-[1.4rem]">
          <div className="grid grid-cols-1 gap-[1.4rem] md:grid-cols-2">
            <label>
              <span className="field-label">Your names</span>
              <input type="text" name="names" placeholder="Ananya & Rohan" required className={`field ${bad("names")}`} />
            </label>
            <label>
              <span className="field-label">Phone</span>
              <input type="tel" name="phone" placeholder="+91" required className={`field ${bad("phone")}`} />
            </label>
          </div>
          <div className="grid grid-cols-1 gap-[1.4rem] md:grid-cols-2">
            <label>
              <span className="field-label">Wedding date</span>
              <input type="date" name="date" className="field" />
            </label>
            <label>
              <span className="field-label">City / Venue</span>
              <input type="text" name="venue" placeholder="Bengaluru, Udaipur, Dubai…" className="field" />
            </label>
          </div>

          <fieldset className="flex flex-wrap gap-[0.6rem]">
            <legend className="field-label mb-[0.8rem] w-full">I&apos;m interested in</legend>
            {serviceOptions.map((s, i) => (
              <label key={s} className="cursor-pointer">
                <input type="checkbox" name="services" value={s} defaultChecked={i === 0} className="peer sr-only" />
                <span className="inline-block rounded-full border border-ink/30 px-[1.1rem] py-[0.55rem] text-[0.72rem] tracking-[0.14em] text-ink-soft uppercase transition-all duration-300 ease-lux peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                  {s}
                </span>
              </label>
            ))}
          </fieldset>

          <label>
            <span className="field-label">Tell us your story</span>
            <textarea
              name="message"
              rows={3}
              placeholder="Events, guest count, the vibe you dream of…"
              className="field min-h-20 resize-y"
            />
          </label>

          <button type="submit" className="btn btn-dark mt-[0.6rem] justify-self-start">
            Send Enquiry
          </button>
          <p aria-live="polite" className="min-h-[1.2em] text-[0.85rem] text-rouge">
            {error}
          </p>
        </form>
      </div>
    </section>
  );
}

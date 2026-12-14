import { cacheLife } from "next/cache";
import Image from "next/image";
import { creds, faqs, instaGrid, marquee, process, services, site, stories, whatsappLink } from "@/lib/content";
import { img } from "@/lib/images";
import { Reveal } from "./reveal";
import { Display, Eyebrow, Logo, Script, SectionHead } from "./ui";

/* Static (server-rendered) sections of the home page. */

export function Loader() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 z-200 grid place-items-center bg-ivory transition-transform delay-200 duration-1100 ease-curtain loaded:-translate-y-full"
    >
      <div className="text-center">
        <span className="loader-mark block pl-[0.18em] font-display text-[clamp(2.4rem,6vw,4rem)] tracking-[0.18em]">
          7MINDS
        </span>
        <span className="loader-line mx-auto my-4 block h-px bg-gold" />
        <span className="loader-sub block pl-[0.6em] text-[0.65rem] tracking-[0.6em] text-muted uppercase">
          Production
        </span>
      </div>
    </div>
  );
}

const grayscaleHover =
  "h-full w-full object-cover grayscale contrast-[1.04] transition-[filter,transform] duration-[1200ms,1600ms] ease-lux group-hover:scale-[1.03] group-hover:grayscale-0";

export function Intro() {
  return (
    <section id="intro" className="mx-auto max-w-site px-pad pt-[clamp(5rem,11vw,10rem)] pb-[clamp(4rem,8vw,7rem)]">
      <Reveal as="figure" className="group relative aspect-4/3 w-full overflow-hidden md:aspect-16/7">
        <Image
          src={img.namaste}
          alt="Bride and groom greeting each other with folded hands under an open sky"
          fill
          sizes="(min-width: 1360px) 1360px, 100vw"
          className={grayscaleHover}
        />
      </Reveal>
      <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-[0.85fr_1fr] md:gap-[clamp(2rem,6vw,7rem)]">
        <Reveal
          as="figure"
          className="group relative z-2 -mt-[22%] ml-auto aspect-4/5 w-[70%] overflow-hidden shadow-[0_0_0_clamp(8px,1.2vw,16px)_var(--color-ivory)] md:-mt-[12%] md:ml-[7%] md:w-auto"
        >
          <Image
            src={img.brideGold}
            alt="Bride in a yellow silk saree adjusting her gold necklace"
            fill
            sizes="(min-width: 768px) 40vw, 70vw"
            className={grayscaleHover}
          />
        </Reveal>
        <Reveal className="max-w-120 pb-4 [&_p]:mb-[1.1rem] [&_p]:text-base [&_p]:text-ink-soft">
          <Display className="mb-8 text-[clamp(2.6rem,5.6vw,5rem)]!">
            Stories
            <br />
            Written
            <br />
            In Light
          </Display>
          <p>We photograph weddings the way they are truly lived: loud, tender, chaotic and achingly beautiful.</p>
          <p>
            From the first turmeric-stained laugh of the haldi to the last slow dance under the stars, we stay close and
            quiet, catching the moments you&apos;ll want to hold forever.
          </p>
          <a href="#portfolio" className="link-arrow">
            Discover our work
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Band() {
  return (
    <Reveal as="section" className="bg-cream px-pad py-[clamp(5rem,11vw,9rem)] text-center">
      <Script>Real love is never rehearsed.</Script>
      <p className="mt-[1.4rem] text-[clamp(1rem,1.5vw,1.15rem)] leading-[1.85] text-ink-soft">
        So we never ask you to perform. Laugh loudly, cry freely, dance badly.
        <br />
        We&apos;ll be right there, quietly turning it all into heirlooms.
      </p>
    </Reveal>
  );
}

export function Creds() {
  return (
    <section
      aria-label="Highlights"
      className="mx-auto grid max-w-site grid-cols-2 gap-y-10 px-pad py-[clamp(3.5rem,7vw,6rem)] md:grid-cols-4 md:gap-y-0"
    >
      {creds.map((c, i) => (
        <Reveal
          key={c.label}
          className={`px-4 text-center ${i % 2 === 1 ? "border-l border-line" : ""} ${i === 2 ? "md:border-l md:border-line" : ""}`}
        >
          <span
            className={`block text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] ${c.serif ? "font-serif font-light" : "font-display"}`}
          >
            {c.num}
            {c.star && <small className="ml-[0.15em] align-super text-[0.45em] text-gold">★</small>}
          </span>
          <span className="mt-[0.7rem] block text-[0.64rem] tracking-[0.32em] text-muted uppercase">{c.label}</span>
        </Reveal>
      ))}
    </section>
  );
}

const storyImg = "h-full w-full object-cover transition-transform duration-1600 ease-lux group-hover:scale-105";

export function Stories() {
  const { s1, s2, s3, s4 } = stories;
  return (
    <section
      id="stories"
      className="mx-auto grid max-w-site grid-cols-1 gap-x-[clamp(1rem,3vw,3rem)] px-pad pt-[clamp(3rem,8vw,7rem)] pb-[clamp(5rem,10vw,9rem)] md:grid-cols-[auto_1fr]"
    >
      <h2 className="mb-[1.6rem] self-start font-display text-[clamp(2.6rem,12vw,3.6rem)] leading-none font-normal whitespace-nowrap uppercase md:mb-0 md:rotate-180 md:text-[clamp(3rem,7vw,6.4rem)] md:[writing-mode:vertical-rl]">
        Love Stories
      </h2>
      <div className="grid h-[150vw] grid-cols-2 grid-rows-[1fr_1fr_1.4fr] gap-[clamp(8px,1vw,14px)] md:h-[clamp(420px,62vw,820px)] md:grid-cols-[1fr_1fr_2.2fr] md:grid-rows-2">
        <Reveal as="figure" className="group relative col-start-1 row-start-1 overflow-hidden">
          <Image src={s1.src} alt={s1.alt} fill sizes="(min-width: 768px) 20vw, 50vw" className={storyImg} />
        </Reveal>
        <Reveal as="figure" className="group relative col-start-2 row-span-2 row-start-1 overflow-hidden">
          <Image src={s2.src} alt={s2.alt} fill sizes="(min-width: 768px) 20vw, 50vw" className={storyImg} />
        </Reveal>
        <Reveal as="figure" className="group relative col-start-1 row-start-2 overflow-hidden">
          <Image src={s3.src} alt={s3.alt} fill sizes="(min-width: 768px) 20vw, 50vw" className={storyImg} />
        </Reveal>
        <Reveal
          as="figure"
          className="group relative col-span-2 col-start-1 row-start-3 overflow-hidden md:col-span-1 md:col-start-3 md:row-span-2 md:row-start-1"
        >
          <Image src={s4.src} alt={s4.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className={storyImg} />
        </Reveal>
      </div>
      <Reveal className="mt-8 flex flex-col items-start justify-between gap-8 md:col-start-2 md:flex-row md:items-end">
        <p className="max-w-120 text-ink-soft">
          A glance, a touch, a joke only the two of you understand.
          <br />
          Every frame we make is a way to keep those unspoken moments alive.
        </p>
        <a href="#portfolio" className="btn">
          View the Portfolio
        </a>
      </Reveal>
    </section>
  );
}

export function Marquee() {
  const frames = [...marquee, ...marquee]; // doubled for a seamless loop
  return (
    <section aria-label="Selected frames" className="group overflow-hidden pb-[clamp(5rem,10vw,8rem)]">
      <div className="flex w-max animate-marquee gap-[14px] group-hover:[animation-play-state:paused]">
        {frames.map((src, i) => (
          <Image
            key={i}
            src={src}
            alt=""
            sizes="300px"
            className="aspect-2/3 h-[clamp(240px,30vw,420px)] w-auto object-cover"
          />
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-ink px-pad py-[clamp(5rem,11vw,9rem)] text-ivory">
      <SectionHead eyebrow="What we create" title="The Collection" />
      <div className="mx-auto grid max-w-site grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-[clamp(1rem,2vw,2rem)] md:gap-y-6 lg:grid-cols-4 lg:gap-y-0">
        {services.map((s, i) => (
          <Reveal as="article" key={s.title} className={`group relative ${i % 2 === 1 ? "lg:mt-16" : ""}`}>
            <div className="relative mb-[1.6rem] aspect-4/3 overflow-hidden md:aspect-3/4">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(min-width: 1080px) 25vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover saturate-[0.85] transition-[transform,filter] duration-[1600ms,1000ms] ease-lux group-hover:scale-106 group-hover:saturate-100"
              />
            </div>
            <span className="font-serif text-[1.1rem] text-gold italic">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-[0.3rem] mb-[0.8rem] font-display text-[clamp(1.15rem,1.6vw,1.45rem)] font-normal tracking-[0.02em] uppercase">
              {s.title}
            </h3>
            <p className="text-[0.92rem] text-ivory/66">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="bg-cream px-pad py-[clamp(5rem,11vw,9rem)]">
      <SectionHead eyebrow="The Experience" title="From Hello to Heirloom" />
      <ol className="mx-auto grid max-w-site grid-cols-1 gap-[clamp(1.5rem,3vw,3rem)] md:grid-cols-2 md:gap-y-12 lg:grid-cols-4 lg:gap-y-[clamp(1.5rem,3vw,3rem)]">
        {process.map((p) => (
          <Reveal as="li" key={p.n} className="border-t border-ink pt-[1.6rem]">
            <span className="font-serif text-[2.4rem] leading-none text-gold italic">{p.n}</span>
            <h3 className="mt-4 mb-[0.7rem] font-display text-[1.2rem] font-normal tracking-[0.02em] uppercase">
              {p.title}
            </h3>
            <p className="text-[0.93rem] text-ink-soft">{p.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-site grid-cols-1 items-center gap-[clamp(2.5rem,7vw,8rem)] px-pad py-[clamp(5rem,11vw,10rem)] md:grid-cols-[1fr_1.1fr]"
    >
      <Reveal
        as="figure"
        className="relative aspect-4/5 overflow-hidden before:pointer-events-none before:absolute before:inset-[18px] before:z-2 before:border before:border-gold/50 before:content-['']"
      >
        {/* TODO: replace with a portrait of Sachin (src/assets/img/founder.webp) */}
        <div className="grid h-full w-full place-items-center bg-linear-160 from-sand to-cream">
          <span className="font-display text-[clamp(5rem,12vw,9rem)] tracking-[0.06em] text-ink/12">7M</span>
        </div>
      </Reveal>
      <Reveal>
        <Eyebrow>Founder &amp; Lead Photographer</Eyebrow>
        <Display className="mb-[0.2rem]">Sachin</Display>
        <Script small className="mb-[1.8rem]">
          the eye behind 7minds
        </Script>
        <div className="max-w-136 [&_p]:mb-[1.1rem] [&_p]:text-ink-soft">
          <p>
            Sachin founded 7minds Production on a simple belief: a wedding is not a photoshoot, it is a story.
            Everything he and the team create starts with listening, to the couple, to the families and to the rhythm
            of the day.
          </p>
          <p>
            Based in Bengaluru and travelling wherever love takes us, from heritage palaces to beach mandaps to Dubai,
            the 7minds team brings the same warmth, calm and obsession with detail to every celebration.
          </p>
        </div>
        <a href={site.founderInstagram} target="_blank" rel="noopener" className="link-arrow">
          Follow Sachin
        </a>
      </Reveal>
    </section>
  );
}

export function Faq() {
  return (
    <section className="border-t border-line px-pad py-[clamp(4rem,9vw,8rem)]">
      <SectionHead eyebrow="Questions & Answers" title="Good to Know" />
      <Reveal className="mx-auto max-w-205">
        {faqs.map((f) => (
          // `name` makes the native accordion exclusive: opening one closes the others
          <details key={f.q} name="faq" className="border-b border-line">
            <summary className="faq-summary relative cursor-pointer py-[1.6rem] pr-12 font-display text-[clamp(1.05rem,1.6vw,1.3rem)]">
              {f.q}
            </summary>
            <p className="max-w-160 animate-fade-down pr-12 pb-[1.8rem] text-ink-soft">{f.a}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}

export function Insta() {
  return (
    <section className="pt-[clamp(4rem,8vw,7rem)] text-center">
      <Reveal
        as="a"
        href={site.instagram}
        target="_blank"
        rel="noopener"
        className="mb-8 inline-block border-b border-line font-serif text-[clamp(1.4rem,2.4vw,2rem)] italic"
      >
        {site.instagramHandle}
      </Reveal>
      <div className="grid grid-cols-3 gap-[6px] md:grid-cols-6">
        {instaGrid.map((src, i) => (
          <a
            key={i}
            href={site.instagram}
            target="_blank"
            rel="noopener"
            aria-label={`View on Instagram (${i + 1})`}
            className="group relative aspect-square overflow-hidden"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 768px) 17vw, 33vw"
              className="object-cover transition-[transform,opacity] duration-[1200ms,400ms] ease-lux group-hover:scale-106 group-hover:opacity-85"
            />
          </a>
        ))}
      </div>
    </section>
  );
}

async function CurrentYear() {
  "use cache";
  cacheLife("days"); // the year only needs refreshing occasionally
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const col = "md:border-l md:border-line md:pl-8";
  const head = "mb-4 text-[0.64rem] font-normal tracking-[0.32em] text-gold uppercase";
  const body = "text-[0.92rem] leading-loose text-ink-soft [&_a:hover]:text-gold";
  return (
    <footer className="grid grid-cols-1 gap-10 bg-cream px-pad pt-[clamp(4rem,7vw,6rem)] pb-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div className="md:col-span-2 lg:col-span-1">
        <Logo align="start" footer />
        <Script small className="mt-[1.2rem]">
          magical weddings, made with love
        </Script>
      </div>
      <div className="lg:border-l lg:border-line lg:pl-8">
        <h4 className={head}>Studio</h4>
        <p className={body}>
          {site.address.lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
      </div>
      <div className={col}>
        <h4 className={head}>Contact</h4>
        <p className={`${body} flex flex-col`}>
          <a href={site.phoneHref}>{site.phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener">
            WhatsApp
          </a>
          <a href={site.instagram} target="_blank" rel="noopener">
            Instagram
          </a>
        </p>
      </div>
      <div className="lg:border-l lg:border-line lg:pl-8">
        <h4 className={head}>Explore</h4>
        <p className={`${body} flex flex-col`}>
          <a href="#stories">Love Stories</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#services">Services</a>
          <a href="#enquire">Enquire</a>
        </p>
      </div>
      <div className="col-span-full mt-6 flex flex-wrap justify-between gap-4 border-t border-line pt-[1.6rem] text-label tracking-[0.18em] text-muted uppercase">
        <span>
          © <CurrentYear /> 7minds Production. All rights reserved.
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hi 7minds, we'd love to know more about your wedding collections.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-80 grid h-[50px] w-[50px] place-items-center rounded-full bg-ink text-ivory shadow-[0_10px_30px_rgb(0_0_0/0.18)] transition-[transform,background] duration-400 ease-lux hover:-translate-y-1 hover:bg-[#25d366] md:right-[1.4rem] md:bottom-[1.4rem] md:h-14 md:w-14"
    >
      <svg viewBox="0 0 32 32" aria-hidden className="h-[26px] w-[26px]">
        <path
          fill="currentColor"
          d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.2-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 10 9.9 5.2 16 5.2S27 10 27 15.9 22.1 26.4 16 26.4zm6-7.8c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 2-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.3z"
        />
      </svg>
    </a>
  );
}

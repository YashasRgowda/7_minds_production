import { Enquire } from "@/components/enquire";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { LoveNotes } from "@/components/love-notes";
import { Portfolio } from "@/components/portfolio";
import { Quote } from "@/components/quote";
import {
  About,
  Band,
  Creds,
  Faq,
  Footer,
  Insta,
  Intro,
  Loader,
  Marquee,
  Process,
  Services,
  Stories,
  WhatsAppFloat,
} from "@/components/sections";
import { SiteProvider } from "@/components/site-provider";

export default function Home() {
  return (
    <SiteProvider>
      <Loader />
      <Header />
      <main>
        <Hero />
        <Intro />
        <Band />
        <Creds />
        <Stories />
        <Marquee />
        <Services />
        <Quote />
        <Portfolio />
        <Process />
        <About />
        <LoveNotes />
        <Faq />
        <Enquire />
        <Insta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </SiteProvider>
  );
}

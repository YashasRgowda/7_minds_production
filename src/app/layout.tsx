import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Mrs_Saint_Delafield, Questrial } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-bodoni",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const delafield = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-delafield",
});

const questrial = Questrial({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-questrial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "7minds Production | Luxury Wedding Photography & Films, Bengaluru",
  description:
    "7minds Production: luxury wedding photography and cinematic wedding films. Based in Bengaluru, available worldwide. Magical weddings, made with love.",
  openGraph: {
    title: "7minds Production | Luxury Wedding Photography & Films",
    description: "Magical weddings, made with love. Based in Bengaluru, available worldwide.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ec",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "7mindsproduction - Wedding Photography",
  url: site.url,
  telephone: site.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating.value, reviewCount: site.rating.count },
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${cormorant.variable} ${delafield.variable} ${questrial.variable}`}
    >
      <body className="is-loading">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

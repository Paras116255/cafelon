import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BookingDialog } from "@/components/BookingDialog";
import { SubscriptionTag } from "@/components/SubscriptionTag";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { studios } from "@/data/salon";
import { site, venues } from "@/data/site";
import "./globals.css";

const serif = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"], // latin-ext carries the ₹ sign
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Cafelon | Café & Salon in Kharadi, Pune",
    template: "%s | Cafelon",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Cafelon café and salon" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1c1613" };

const address = {
  "@type": "PostalAddress",
  streetAddress: `${site.address.line1}, South Main Road, Kharadi`,
  addressLocality: "Pune",
  addressRegion: "Maharashtra",
  postalCode: "411014",
  addressCountry: "IN",
};
const serviceOptions = studios.map((s) => ({
  studio: s.title,
  services: s.groups.flatMap((g) => g.services.map((x) => x.name)),
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CafeOrCoffeeShop",
      name: "Cafelon Café",
      url: `${site.url}/cafe`,
      image: `${site.url}/images/og.jpg`,
      telephone: venues.cafe.tel,
      menu: `${site.url}/cafe#menu`,
      address,
      sameAs: site.instagram,
    },
    {
      "@type": "BeautySalon",
      name: "Cafelon Salon",
      url: `${site.url}/salon`,
      image: `${site.url}/images/og.jpg`,
      telephone: venues.salon.tel,
      address,
      sameAs: site.instagram,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <SubscriptionTag />
        <WhatsAppWidget />
        <BookingDialog serviceOptions={serviceOptions} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

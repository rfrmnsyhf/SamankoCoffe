import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Manrope } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { LangAttribute } from "@/components/LangAttribute";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CoffeeShop",
  name: "Samanko Coffee Roasters",
  description:
    "Specialty coffee roastery and lifestyle cafe in Tanjungpinang. Freshly roasted beans, artisan pastries, and comforting dishes.",
  url: "https://samankocoffee.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Wiratno, Tanjung Pinang Kota",
    addressLocality: "Tanjung Pinang",
    addressRegion: "Kepulauan Riau",
    addressCountry: "ID",
  },
  openingHours: "Mo-Su 08:00-22:00",
  telephone: "+62 812-XXXX-XXXX",
  priceRange: "$$",
  servesCuisine: ["Coffee", "Pastries", "Comfort Food"],
  sameAs: ["https://instagram.com/samanko.roasters"],
};

export const metadata: Metadata = {
  title: "Samanko Coffee Roasters | Crafted by Roasters. Enjoyed by Everyone.",
  description:
    "Specialty coffee roastery and lifestyle cafe in Tanjungpinang. Freshly roasted beans, artisan pastries, and comforting dishes in a warm, inviting space.",
  keywords: [
    "coffee shop",
    "specialty coffee",
    "roastery",
    "Tanjungpinang",
    "Batam",
    "croissant",
    "latte",
    "cafe",
  ],
  openGraph: {
    title: "Samanko Coffee Roasters",
    description: "Crafted by Roasters. Enjoyed by Everyone.",
    type: "website",
    locale: "en_US",
    alternateLocale: "id_ID",
    siteName: "Samanko Coffee Roasters",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Samanko Coffee Roasters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samanko Coffee Roasters",
    description: "Crafted by Roasters. Enjoyed by Everyone.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${manrope.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-cream text-text-main antialiased">
        <LanguageProvider>
          <LangAttribute />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream focus:outline-none"
          >
            Skip to content
          </a>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

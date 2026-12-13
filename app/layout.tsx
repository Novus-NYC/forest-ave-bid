import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://forestavenuebid.com"),
  title: {
    default: "Forest Avenue BID | Staten Island, NY",
    template: "%s | Forest Avenue BID",
  },
  description:
    "The Forest Avenue Business Improvement District supports local businesses, drives commercial revitalization, and builds community along Staten Island's Forest Avenue corridor.",
  keywords: [
    "Forest Avenue BID",
    "Staten Island business improvement district",
    "Forest Avenue businesses",
    "Staten Island commerce",
    "West Brighton",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://forestavenuebid.com",
    siteName: "Forest Avenue BID",
    title: "Forest Avenue BID | Staten Island, NY",
    description:
      "Supporting local businesses and building community along Staten Island's Forest Avenue corridor.",
    images: [
      {
        url: "/photos/legacy/gifted.jpg",
        width: 1024,
        height: 768,
        alt: "Gifted storefront on Forest Avenue, Staten Island",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Forest Avenue BID | Staten Island, NY",
    description:
      "Supporting local businesses and building community along Staten Island's Forest Avenue corridor.",
    images: ["/photos/legacy/gifted.jpg"],
  },
  icons: {
    icon: [{ url: "/icon.jpg", type: "image/jpeg" }],
    shortcut: ["/icon.jpg"],
    apple: [{ url: "/icon.jpg", type: "image/jpeg" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

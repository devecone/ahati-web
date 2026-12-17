import type { Metadata } from "next";
import { siteOrigin } from "@/lib/supabase/env";
import { Cormorant_Garamond, Noto_Sans_Ethiopic, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "700"],
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display-face",
  weight: ["400", "500"],
});

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  variable: "--font-ethiopic",
  weight: ["400", "500", "700"],
});

const description = "Ahati is a gallery for original work. Prices are in Ethiopian birr.";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: {
    default: "Ahati",
    template: "%s · Ahati",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Ahati",
    title: "Ahati",
    description,
    images: [
      {
        url: "/mark.jpg",
        width: 640,
        height: 640,
        alt: "Ahati",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Ahati",
    description,
    images: ["/mark.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${display.variable} ${ethiopic.variable} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}

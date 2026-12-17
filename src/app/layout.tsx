import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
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

export const metadata: Metadata = {
  title: {
    default: "Ahati",
    template: "%s · Ahati",
  },
  description: "Ahati is a gallery for original work. Prices are in Ethiopian birr.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${display.variable} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}

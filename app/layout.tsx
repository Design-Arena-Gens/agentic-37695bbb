import "./globals.css";
import { Playfair_Display } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-canon"
});

export const metadata: Metadata = {
  title: "Canon Camera Morph",
  description: "Watch the Canon logo morph into a camera silhouette."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable}`}>
      <body className="bg-neutral-950 text-white antialiased">{children}</body>
    </html>
  );
}

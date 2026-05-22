import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "../globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Duran Doğan — Anasayfa",
  robots: "noindex, nofollow",
};

/** WordPress embed: header yok (WP dd-header kullanılır) */
export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${outfit.variable} ${dmSans.variable} h-full`}>
      <body className="dd-wp-embed min-h-full antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

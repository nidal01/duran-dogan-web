import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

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
  title: "Duran Doğan — Ambalajda Öncü Marka",
  description:
    "90 yıllık ambalaj uzmanlığı. Sürdürülebilir, yenilikçi ambalaj çözümleri — İstanbul'dan dünyaya.",
  robots: "noindex, nofollow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${outfit.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full antialiased">
        <Header />
        <SmoothScroll>{children}</SmoothScroll>
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  var MENU_ID = "dd-mobile-menu-toggle";
  var OVERLAY_ID = "dd-mobile-overlay";
  function closeMenu() {
    var c = document.getElementById(MENU_ID);
    if (c) c.checked = false;
    document.body.classList.remove("dd-menu-open");
    document.body.style.overflow = "";
  }
  function syncMenu() {
    var c = document.getElementById(MENU_ID);
    var open = !!(c && c.checked);
    document.body.classList.toggle("dd-menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === MENU_ID) syncMenu();
  });
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var overlay = document.getElementById(OVERLAY_ID);
    var link = t.closest("a[data-dd-mobile-link], a.dd-mobile-cta");
    if (!link || !overlay || !overlay.contains(link)) return;
    closeMenu();
  }, true);
})();
`,
          }}
        />
      </body>
    </html>
  );
}

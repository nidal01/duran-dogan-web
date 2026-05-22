import { WORDPRESS_SITE } from "./nav";

/**
 * Header menüsü (nav.json) ile birebir yollar — tek kaynak.
 * Anasayfa bölüm id / hash değerleri bu slug'lardan türetilir.
 */
export const paths = {
  home: "/",
  about: "/hakkimizda/",
  glossGreen: "/gloss-green/",
  production: "/uretim-surecleri/",
  qualityAssurance: "/kalite-guvence-yonetim-sistemi/",
  productSafety: "/urun-guvenligi/",
  environment: "/cevre-ve-surdurulebilirlik/",
  occupationalHealth: "/is-sagligi-ve-guvenligi/",
  bgys: "/bgys-politikamiz/",
  sustainabilityStrategy: "/our-process/",
  biodiversity: "/biyocesitlilik-ve-cevresel-etki/",
  socialCompliance: "/sosyal-uygunluk-ve-etik/",
  sustainabilityReports: "/surdurulebilirlik-raporlamalari/",
  portfolio: "/portfoyumuz/",
  boutique: "/butik/",
  medikal: "/medikal/",
  personalCare: "/kisisel-bakim/",
  beverage: "/icecek/",
  food: "/gida-urunlerimiz/",
  homeProducts: "/ev-urunleri/",
  corporate: "/kurumsal/",
  annualReports: "/yillik-faliyet-raporlari/",
  financialInfo: "/finansal-bilgiler/",
  hr: "/insan-kaynaklari/",
  contact: "/iletisim/",
} as const;

export type SitePathKey = keyof typeof paths;

export function pathSlug(path: string): string {
  return path.replace(/^\/+|\/+$/g, "");
}

/** Tam site URL — header NavAnchor ile aynı */
export function siteUrl(key: SitePathKey): string {
  const p = paths[key];
  if (p === "/") return "/";
  return `${WORDPRESS_SITE}${p}`;
}

/** Anasayfa içi kaydırma (#slug) */
export function homeHash(key: SitePathKey): string {
  if (key === "home") return "#hero";
  return `#${pathSlug(paths[key])}`;
}

/** Bölüm element id — header slug ile uyumlu */
export function sectionId(key: SitePathKey): string {
  if (key === "home") return "hero";
  return pathSlug(paths[key]);
}

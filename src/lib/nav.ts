import rawNav from "@/data/nav.json";

export const WORDPRESS_SITE =
  process.env.NEXT_PUBLIC_WORDPRESS_URL ?? "https://dd.wordpressajansi.tr";

const wp = (path: string) =>
  `${WORDPRESS_SITE}${path.startsWith("/") ? path : `/${path}`}`;

export type NavLinkItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

type RawNavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

function resolveHref(href: string): string {
  if (href === "#" || href === "/") return href;
  if (href.startsWith("http")) return href;
  return wp(href);
}

function mapNavItem(item: RawNavItem): NavLinkItem {
  return {
    label: item.label,
    href: resolveHref(item.href),
    children: item.children?.map((c) => ({
      label: c.label,
      href: resolveHref(c.href),
    })),
  };
}

/** Next + WordPress ortak menü kaynağı (src/data/nav.json) */
export const navLinks: NavLinkItem[] = (rawNav as RawNavItem[]).map(mapNavItem);

export { paths, homeHash, sectionId, siteUrl, type SitePathKey } from "./site-links";

export const brandLogo = {
  src: `${WORDPRESS_SITE}/wp-content/uploads/2022/09/whitelogo.png`,
  alt: "Duran Doğan",
  width: 1130,
  height: 456,
} as const;

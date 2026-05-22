import { news as fallbackNews } from "@/lib/data";

const WP_API_URL =
  process.env.WORDPRESS_API_URL ?? "https://dd.wordpressajansi.tr";

export type NewsPost = {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  href: string;
  image: string | null;
};

type WpApiPost = {
  id: number;
  date: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url?: string }>;
    "wp:term"?: Array<Array<{ taxonomy: string; name: string }>>;
  };
};

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("tr-TR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function mapPost(post: WpApiPost): NewsPost {
  const embedded = post._embedded;
  const featured = embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null;
  const terms = embedded?.["wp:term"]?.flat() ?? [];
  const category =
    terms.find((t) => t.taxonomy === "category")?.name ?? "Haberler";

  return {
    id: post.id,
    title: stripHtml(post.title.rendered),
    excerpt: stripHtml(post.excerpt.rendered),
    date: formatDate(post.date),
    category,
    href: post.link,
    image: featured,
  };
}

function fallbackPosts(): NewsPost[] {
  return fallbackNews.map((item, i) => ({
    id: i,
    title: item.title,
    excerpt: "",
    date: item.date,
    category: item.category,
    href: "#",
    image: null,
  }));
}

/** WordPress REST API üzerinden son blog yazılarını çeker. */
export async function getWordPressPosts(perPage = 3): Promise<NewsPost[]> {
  const url = new URL(`${WP_API_URL}/wp-json/wp/v2/posts`);
  url.searchParams.set("per_page", String(perPage));
  url.searchParams.set("_embed", "1");
  url.searchParams.set("orderby", "date");
  url.searchParams.set("order", "desc");

  try {
    const res = await fetch(url.toString(), {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.warn(`WordPress API ${res.status}: ${url}`);
      return fallbackPosts();
    }

    const data = (await res.json()) as WpApiPost[];
    if (!Array.isArray(data) || data.length === 0) return fallbackPosts();

    return data.map(mapPost);
  } catch (err) {
    console.warn("WordPress API erişilemedi:", err);
    return fallbackPosts();
  }
}

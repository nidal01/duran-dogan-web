import { getWordPressPosts } from "@/lib/wordpress";
import { NewsGrid } from "@/components/sections/NewsGrid";

export async function News() {
  const posts = await getWordPressPosts(3);
  return <NewsGrid posts={posts} />;
}

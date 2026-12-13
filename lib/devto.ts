export type Article = {
  id: number;
  title: string;
  description: string;
  url: string;
  published_at: string;
  reading_time_minutes: number;
  tag_list: string[];
};

// Runs at build time. Posts are baked into the static HTML; the deploy
// workflow rebuilds weekly so new dev.to posts show up automatically.
export async function getArticles(username: string): Promise<Article[]> {
  try {
    const res = await fetch(
      `https://dev.to/api/articles?username=${encodeURIComponent(username)}&per_page=30`,
      { cache: "force-cache" },
    );
    if (!res.ok) return [];
    return (await res.json()) as Article[];
  } catch {
    return [];
  }
}

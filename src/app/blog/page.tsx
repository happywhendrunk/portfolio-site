import type { Metadata } from "next";
import Link from "next/link";
import { supabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing on backend systems, architecture, and developer tooling by Pratham Sapkota.",
};

export default async function BlogPage() {
  let posts: Record<string, unknown>[] = [];
  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .is("deleted_at", null)
      .order("created_at", { ascending: false });

    if (!error && data) {
      posts = data as Record<string, unknown>[];
    } else {
      console.error("Failed to fetch blogs:", error);
    }
  } catch (error) {
    console.error("Unexpected error fetching blogs:", error);
  }

  return (
    <div>
      <h1 className="font-ndot text-xs tracking-widest mb-8 pb-4 border-b border-paper opacity-60">
        BLOG
      </h1>

      {posts.length === 0 ? (
        <p className="text-sm opacity-40">No posts yet. Check back soon.</p>
      ) : (
        <div>
          {posts.map((post) => (
            <Link
              key={String(post.id)}
              href={`/blog/${post.id}`}
              className="block border-b border-paper py-8 hover:bg-paper hover:text-ink group px-2 -mx-2"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                <h2 className="font-ndot text-base tracking-wide leading-tight max-w-lg">
                  {String(post.title)}
                </h2>
                <time
                  className="text-xs font-mono opacity-40 group-hover:opacity-70 whitespace-nowrap shrink-0"
                  dateTime={new Date(post.created_at as string).toISOString()}
                >
                  {new Date(post.created_at as string).toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    },
                  )}
                </time>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

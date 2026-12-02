import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { sanityFetch } from "@/sanity/lib/live";
import { BREAKING_NEWS_QUERY } from "@/lib/queries";

export async function BreakingNewsBar() {
  const { data } = await sanityFetch({ query: BREAKING_NEWS_QUERY });

  if (!data) return null;

  const slug = data.linkedArticle?.slug;

  const content = (
    <>
      <Badge variant="destructive">Breaking</Badge>
      <span className="font-medium">{data.headline}</span>
    </>
  );

  return (
    <div role="status" aria-live="polite" className="border-b bg-destructive/10">
      <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-2 text-sm">
        {slug ? (
          <Link
            href={`/articles/${slug}`}
            className="flex items-center gap-3 hover:underline"
          >
            {content}
          </Link>
        ) : (
          content
        )}
      </div>
    </div>
  );
}
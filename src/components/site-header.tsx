import Link from "next/link";

import { TOPICS_NAV_QUERY } from "@/lib/queries";
import { sanityFetch } from "@/sanity/lib/live";

export async function SiteHeader() {
  const { data: topics } = await sanityFetch({ query: TOPICS_NAV_QUERY });

  return (
    <header className="border-b">
      <div className="mx-auto flex w-full max-w-5xl items-center gap-6 px-4 py-4">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          Newsroom
        </Link>

        <nav
          aria-label="Topics"
          className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto text-sm"
        >
          {topics?.map((topic) => (
            <Link
              key={topic._id}
              href={`/topics/${topic.slug}`}
              className="whitespace-nowrap text-muted-foreground hover:text-foreground"
            >
              {topic.title}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
import Image from "next/image";
import { notFound } from "next/navigation";

import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { ArticleCard } from "@/components/articleCard";
import { ISSUE_QUERY } from "@/lib/queries";

export default async function IssuePage(props: PageProps<"/issues/[slug]">) {
  const { slug } = await props.params;
  const { data: issue } = await sanityFetch({
    query: ISSUE_QUERY,
    params: { slug },
  });

  if (!issue) notFound();

  const date = issue.publishDate
    ? new Date(issue.publishDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-12">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
        {issue.coverImage?.asset && (
          <Image
            src={urlFor(issue.coverImage).width(320).height(420).url()}
            alt={issue.coverImage.alt ?? issue.title ?? ""}
            width={320}
            height={420}
            className="h-auto w-48 rounded-lg"
            priority
          />
        )}
        <div>
          <p className="text-sm uppercase tracking-wide text-muted-foreground">
            Issue #{issue.issueNumber}
          </p>
          <h1 className="mt-1 text-4xl font-semibold tracking-tight">
            {issue.title}
          </h1>
          <p className="mt-2 text-muted-foreground">{date}</p>
        </div>
      </div>

      {!issue.articles?.length ? (
        <p className="mt-10 text-muted-foreground">No articles yet.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {issue.articles.map((article) => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      )}
    </main>
  );
}
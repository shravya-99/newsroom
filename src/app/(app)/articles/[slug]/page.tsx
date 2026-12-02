import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { ARTICLE_QUERY } from "@/lib/queries";
import { ArticleBody } from "@/components/articleBody";

export async function generateMetadata(
  props: PageProps<"/articles/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const { data: article } = await sanityFetch({
    query: ARTICLE_QUERY,
    params: { slug },
    stega: false,
  });

  if (!article) return {};

  return {
    title: article.title ?? "Article",
    description: article.excerpt ?? undefined,
  };
}

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function ArticlePage(
  props: PageProps<"/articles/[slug]">,
) {
  const { slug } = await props.params;
  const { data: article } = await sanityFetch({
    query: ARTICLE_QUERY,
    params: { slug },
  });

  if (!article) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <Link href="/" className="text-sm text-muted-foreground hover:underline">
        ← Back to latest
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap gap-2">
          {article.series && (
            <Link href={`/series/${article.series.slug}`}>
              <Badge variant="outline">Series: {article.series.title}</Badge>
            </Link>
          )}
          {article.topics?.map((topic) => (
            <Link key={topic.slug} href={`/topics/${topic.slug}`}>
              <Badge variant="secondary">{topic.title}</Badge>
            </Link>
          ))}
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          {article.title}
        </h1>
        {article.excerpt && (
          <p className="mt-3 text-xl text-muted-foreground">
            {article.excerpt}
          </p>
        )}
        <p className="mt-4 text-sm text-muted-foreground">
          {article.author?.name}
          {article.author?.role ? `, ${article.author.role}` : ""} ·{" "}
          {formatDate(article.publishedAt)}
        </p>
      </header>

      {article.mainImage?.asset && (
        <Image
          src={urlFor(article.mainImage).width(1400).height(700).url()}
          alt={article.mainImage.alt ?? article.title ?? ""}
          width={1400}
          height={700}
          className="mt-8 h-auto w-full rounded-lg"
          priority
        />
      )}

      {article.body && (
        <div className="mt-8">
          <ArticleBody value={article.body} />
        </div>
      )}

      {article.author && (
        <>
          <Separator className="my-10" />
          <aside className="flex items-start gap-4">
            {article.author.image?.asset && (
              <Image
                src={urlFor(article.author.image).width(96).height(96).url()}
                alt={article.author.image.alt ?? article.author.name ?? ""}
                width={96}
                height={96}
                className="size-16 rounded-full object-cover"
              />
            )}
            <div>
              <p className="font-semibold">{article.author.name}</p>
              {article.author.role && (
                <p className="text-sm text-muted-foreground">
                  {article.author.role}
                </p>
              )}
              {article.author.bio && (
                <p className="mt-2 text-sm">{article.author.bio}</p>
              )}
            </div>
          </aside>
        </>
      )}
    </main>
  );
}

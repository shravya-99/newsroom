import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { HOME_QUERY } from "@/lib/queries";

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default async function Home() {
  const { data: articles } = await sanityFetch({ query: HOME_QUERY });

  if (!articles?.length) {
    return (
      <main className="mx-auto w-full max-w-5xl px-4 py-12">
        <p className="text-muted-foreground">No articles published yet.</p>
      </main>
    );
  }

  const [lead, ...rest] = articles;

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Latest</h1>

      <Link href={`/articles/${lead.slug}`} className="block">
        <Card className="overflow-hidden">
          {lead.mainImage?.asset && (
            <Image
              src={urlFor(lead.mainImage).width(1200).height(600).url()}
              alt={lead.mainImage.alt ?? lead.title ?? ""}
              width={1200}
              height={600}
              className="h-auto w-full"
              priority
            />
          )}
          <CardHeader>
            <div className="flex flex-wrap gap-2">
              {lead.topics?.map((topic) => (
                <Badge key={topic.slug} variant="secondary">
                  {topic.title}
                </Badge>
              ))}
            </div>
            <CardTitle className="text-2xl">{lead.title}</CardTitle>
            <CardDescription>{lead.excerpt}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {lead.author?.name} · {formatDate(lead.publishedAt)}
          </CardContent>
        </Card>
      </Link>

      {rest.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <Link key={article._id} href={`/articles/${article.slug}`}>
              <Card className="h-full overflow-hidden">
                {article.mainImage?.asset && (
                  <Image
                    src={urlFor(article.mainImage).width(600).height(340).url()}
                    alt={article.mainImage.alt ?? article.title ?? ""}
                    width={600}
                    height={340}
                    className="h-auto w-full"
                  />
                )}
                <CardHeader>
                  <CardTitle>{article.title}</CardTitle>
                  <CardDescription>{article.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {article.author?.name} · {formatDate(article.publishedAt)}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
import Image from "next/image";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { urlFor } from "@/sanity/lib/image";

import type { HOME_QUERY_RESULT } from "../../sanity.types";

type ArticleCardProps = {
  article: {
    _id: string;
    title: string | null;
    slug: string | null;
    excerpt: string | null;
    mainImage: HOME_QUERY_RESULT[number]["mainImage"];
    publishedAt: string | null;
    author: { name: string | null } | null;
  };
};

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.slug}`}>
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
  );
}
import { ArticleCard } from "@/components/articleCard";
import { TOPIC_QUERY } from "@/lib/queries";
import { sanityFetch } from "@/sanity/lib/live";
import { notFound } from "next/navigation";



export default async function TopicPage(props: PageProps<"/topics/[slug]">) {
  const { slug } = await props.params;
  const { data: topic } = await sanityFetch({
    query: TOPIC_QUERY,
    params: { slug },
  });

  if (!topic) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-12">
      <p className="text-sm uppercase tracking-wide text-muted-foreground">
        Topic
      </p>
      <h1 className="mt-1 text-4xl font-semibold tracking-tight">
        {topic.title}
      </h1>
      {topic.description && (
        <p className="mt-3 text-lg text-muted-foreground">
          {topic.description}
        </p>
      )}

      {topic.articles.length === 0 ? (
        <p className="mt-10 text-muted-foreground">No articles yet.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topic.articles.map((article) => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      )}
    </main>
  );
}
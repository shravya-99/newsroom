import Image from "next/image";
import { PortableText } from "next-sanity";

import { urlFor } from "@/sanity/lib/image";

type Props = {
  value: React.ComponentProps<typeof PortableText>["value"];
};

export function ArticleBody({ value }: Props) {
  return (
    <PortableText
      value={value}
      components={{
        block: {
          normal: ({ children }) => (
            <p className="my-5 text-lg leading-8">{children}</p>
          ),
          h2: ({ children }) => (
            <h2 className="mt-10 mb-4 text-2xl font-semibold tracking-tight">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-8 mb-3 text-xl font-semibold">{children}</h3>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-6 border-l-4 pl-4 italic text-muted-foreground">
              {children}
            </blockquote>
          ),
        },
        list: {
          bullet: ({ children }) => (
            <ul className="my-5 list-disc pl-6 text-lg leading-8">{children}</ul>
          ),
          number: ({ children }) => (
            <ol className="my-5 list-decimal pl-6 text-lg leading-8">
              {children}
            </ol>
          ),
        },
        types: {
          image: ({ value }) =>
            value?.asset ? (
              <figure className="my-8">
                <Image
                  src={urlFor(value).width(1200).url()}
                  alt={value.alt ?? ""}
                  width={1200}
                  height={675}
                  className="h-auto w-full rounded-lg"
                />
                {value.caption && (
                  <figcaption className="mt-2 text-sm text-muted-foreground">
                    {value.caption}
                  </figcaption>
                )}
              </figure>
            ) : null,
        },
      }}
    />
  );
}
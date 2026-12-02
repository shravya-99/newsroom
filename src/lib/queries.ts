import { defineQuery } from 'next-sanity'

export const HOME_QUERY = defineQuery(`
  *[_type == "article" && defined(slug.current)]
    | order(publishedAt desc)[0...12]{
      _id,
      title,
      "slug": slug.current,
      excerpt,
      mainImage,
      publishedAt,
      author->{ name },
      topics[]->{ title, "slug": slug.current }
    }
`)

export const ARTICLE_QUERY = defineQuery(`
  *[_type == "article" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    publishedAt,
    body,
    author->{ name, role, bio, image },
    topics[]->{ title, "slug": slug.current },
    series->{ title, "slug": slug.current }
  }
`)

export const BREAKING_NEWS_QUERY = defineQuery(`
  *[_type == "breakingNews"
    && active == true
    && (!defined(expiresAt) || expiresAt > now())
  ] | order(_updatedAt desc)[0]{
    _id,
    headline,
    linkedArticle->{ "slug": slug.current }
  }
`)

export const TOPIC_QUERY = defineQuery(`
  *[_type == "topic" && slug.current == $slug][0]{
    _id,
    title,
    description,
    "articles": *[_type == "article" && ^._id in topics[]._ref]
      | order(publishedAt desc){
        _id,
        title,
        "slug": slug.current,
        excerpt,
        mainImage,
        publishedAt,
        author->{ name }
      }
  }
`)

export const SERIES_QUERY = defineQuery(`
  *[_type == "series" && slug.current == $slug][0]{
    _id,
    title,
    description,
    "articles": *[_type == "article" && series._ref == ^._id]
      | order(publishedAt desc){
        _id,
        title,
        "slug": slug.current,
        excerpt,
        mainImage,
        publishedAt,
        author->{ name }
      }
  }
`)

export const ISSUE_QUERY = defineQuery(`
  *[_type == "issue" && slug.current == $slug][0]{
    _id,
    title,
    issueNumber,
    publishDate,
    coverImage,
    "articles": articles[defined(@->_id)]->{
      _id,
      title,
      "slug": slug.current,
      excerpt,
      mainImage,
      publishedAt,
      author->{ name }
    }
  }
`)
export const TOPICS_NAV_QUERY = defineQuery(`
  *[_type == "topic" && defined(slug.current)] | order(title asc){
    _id,
    title,
    "slug": slug.current
  }
`)
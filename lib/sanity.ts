// lib/sanity.ts
import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  useCdn: false, // Disable CDN for development to get fresh data
  apiVersion: '2024-01-01',
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// GROQ queries
export const articlesQuery = `*[_type == "article"] | order(_createdAt asc) {
  _id,
  title,
  slug,
  excerpt,
  featuredImage,
  categories[]->{
    _id,
    title,
    slug
  },
  tags
}`

export const articleBySlugQuery = `*[_type == "article" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  excerpt,
  featuredImage,
  content,
  categories[]->{
    _id,
    title,
    slug
  },
  tags
}`
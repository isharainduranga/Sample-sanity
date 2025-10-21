// app/articles/[slug]/page.tsx
import { Metadata } from 'next'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'
import { client, articleBySlugQuery, urlFor } from '@/lib/sanity'
import { Article } from '@/types/article'

interface Props {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article: Article = await client.fetch(articleBySlugQuery, {
    slug: params.slug,
  })

  if (!article) {
    return {
      title: 'Article Not Found',
    }
  }

  const imageUrl = article.featuredImage 
    ? urlFor(article.featuredImage).width(1200).height(630).url()
    : ''

  return {
    title: article.title,
    description: article.excerpt,
      openGraph: {
        title: article.title,
        description: article.excerpt,
        images: imageUrl ? [{ url: imageUrl }] : [],
        type: 'article',
      },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: imageUrl ? [imageUrl] : [],
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const article: Article = await client.fetch(articleBySlugQuery, {
    slug: params.slug,
  })


  if (!article) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-600">The article you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  const imageUrl = article.featuredImage 
    ? urlFor(article.featuredImage).width(1200).height(600).url()
    : ''

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <div className="relative">
        {imageUrl && (
          <div className="aspect-[2/1] relative">
            <Image
              src={imageUrl}
              alt={article.featuredImage?.alt || article.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black bg-opacity-20" />
          </div>
        )}
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className={`${imageUrl ? 'relative -mt-20' : ''}`}>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {article.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-lg shadow-sm p-8">
          {article.content && (
            <div className="prose prose-lg max-w-none">
              <PortableText
                value={article.content}
                components={{
                  types: {
                    image: ({ value }) => (
                      <div className="my-8">
                        <Image
                          src={urlFor(value).width(800).url()}
                          alt={value.alt || ''}
                          width={800}
                          height={400}
                          className="rounded-lg"
                        />
                      </div>
                    ),
                  },
                  block: {
                    h2: ({ children }) => (
                      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">
                        {children}
                      </h3>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-700 my-6">
                        {children}
                      </blockquote>
                    ),
                    normal: ({ children }) => (
                      <p className="text-gray-700 leading-relaxed mb-4">
                        {children}
                      </p>
                    ),
                  },
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

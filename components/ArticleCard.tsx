// components/ArticleCard.tsx
import Image from 'next/image'
import Link from 'next/link'
import { ArticleCard as ArticleCardType } from '@/types/article'
import { urlFor } from '@/lib/sanity'

interface ArticleCardProps {
  article: ArticleCardType
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const imageUrl = article.featuredImage 
    ? urlFor(article.featuredImage).width(400).height(250).url()
    : '/placeholder-image.jpg'

  return (
    <Link 
      href={`/articles/${article.slug.current}`}
      className="group block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <Image
          src={imageUrl}
          alt={article.featuredImage?.alt || article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-200"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      
      <div className="p-6">
        {/* Categories */}
        {article.categories && article.categories.length > 0 && (
          <div className="mb-2">
            <div className="flex flex-wrap gap-1">
              
              {article.categories.length > 2 && (
                <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
                  +{article.categories.length - 2}
                </span>
              )}
            </div>
          </div>
        )}

        <h3 className="font-bold text-gray-900 text-lg mb-3 group-hover:text-gray-700 transition-colors">
          {article.title}
        </h3>
        
        <p className="text-gray-600 text-sm leading-relaxed mb-3" style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {article.excerpt || 'Read more about this article...'}
        </p>
      </div>
    </Link>
  )
}

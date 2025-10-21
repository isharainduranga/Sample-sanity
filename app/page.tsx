// app/page.tsx
import Link from 'next/link'
import { client, articlesQuery } from '@/lib/sanity'
import { ArticleCard as ArticleCardType } from '@/types/article'
import ArticleCard from '@/components/ArticleCard'

export default async function HomePage() {
  const articles: ArticleCardType[] = await client.fetch(articlesQuery)
  
  // Group articles by category
  const articlesByCategory = articles.reduce((acc, article) => {
    if (article.categories && article.categories.length > 0) {
      article.categories.forEach(category => {
        if (!acc[category._id]) {
          acc[category._id] = {
            category,
            articles: []
          }
        }
        acc[category._id].articles.push(article)
      })
    } else {
      // Articles without categories go to "Uncategorized"
      if (!acc['uncategorized']) {
        acc['uncategorized'] = {
          category: { _id: 'uncategorized', title: 'Uncategorized', slug: { current: 'uncategorized' } },
          articles: []
        }
      }
      acc['uncategorized'].articles.push(article)
    }
    return acc
  }, {} as Record<string, { category: any, articles: ArticleCardType[] }>)

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
   

        {/* Articles by Category */}
        {Object.keys(articlesByCategory).length > 0 ? (
          <div className="space-y-16">
            {Object.values(articlesByCategory).map(({ category, articles }) => (
              <div key={category._id} className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  {category.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {articles.map((article) => (
                    <ArticleCard key={article._id} article={article} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">No articles found.</p>
            <p className="text-gray-400 text-sm">
              Make sure your Sanity project is configured correctly and you have published articles.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

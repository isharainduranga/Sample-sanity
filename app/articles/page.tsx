// app/articles/page.tsx
import { client, articlesQuery } from '@/lib/sanity'
import { ArticleCard as ArticleCardType } from '@/types/article'
import ArticleCard from '@/components/ArticleCard'

export default async function ArticlesPage() {
  const articles: ArticleCardType[] = await client.fetch(articlesQuery)

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Section
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our latest articles and insights
          </p>
        </div>

        {/* Articles Grid */}
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article._id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No articles found.</p>
          </div>
        )}

      </div>
    </div>
  )
}

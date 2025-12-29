'use client'

import Link from 'next/link'
import { use } from 'react'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { DEMO_BRANDS, DEMO_ARTICLES, STATUS_COLORS, STATUS_LABELS } from '@/lib/demo-data'

export default function BrandArticlesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const brand = DEMO_BRANDS.find(b => b.id === id)
  const articles = DEMO_ARTICLES.filter(a => a.brand === brand?.name)

  if (!brand) {
    return <div className="p-8 text-center text-muted-foreground">Brand not found</div>
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link href={`/demo/brands/${id}`} className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeftIcon className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">{brand.name} Articles</h1>
          <p className="text-muted-foreground text-sm">{articles.length} articles</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Title</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Writer</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">DR</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {articles.map(article => (
              <tr key={article.id} className="hover:bg-muted/30">
                <td className="p-3">
                  <div className="font-medium text-sm">{article.title}</div>
                  {article.publishedUrl && (
                    <div className="text-xs text-muted-foreground">{article.publishedUrl}</div>
                  )}
                </td>
                <td className="p-3 text-sm text-muted-foreground">{article.writer}</td>
                <td className="p-3">
                  <span
                    className="px-2 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${STATUS_COLORS[article.status]}20`,
                      color: STATUS_COLORS[article.status]
                    }}
                  >
                    {STATUS_LABELS[article.status]}
                  </span>
                </td>
                <td className="p-3 text-sm">{article.dr || '-'}</td>
                <td className="p-3 text-sm text-muted-foreground">{article.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

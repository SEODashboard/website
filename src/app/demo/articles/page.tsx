'use client'

import { useState } from 'react'
import { DocumentTextIcon, LinkIcon } from '@heroicons/react/24/outline'
import { DEMO_ARTICLES, DEMO_BRANDS, STATUS_COLORS, STATUS_LABELS } from '@/lib/demo-data'

export default function DemoArticlesPage() {
  const [selectedBrand, setSelectedBrand] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')

  const filteredArticles = DEMO_ARTICLES.filter(article => {
    const matchesBrand = selectedBrand === 'all' || article.brand === DEMO_BRANDS.find(b => b.id === selectedBrand)?.name
    const matchesStatus = selectedStatus === 'all' || article.status === selectedStatus
    return matchesBrand && matchesStatus
  })

  const liveCount = DEMO_ARTICLES.filter(a => a.status === 'LIVE').length
  const pendingCount = DEMO_ARTICLES.filter(a => ['SUBMITTED', 'ACCEPTED', 'SENT_TO_DEV'].includes(a.status)).length

  return (
    <div className="page-container">
      <div className="page-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <DocumentTextIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h1 className="page-title">Articles</h1>
              <p className="text-sm text-muted-foreground">{filteredArticles.length} articles</p>
            </div>
          </div>
          <button className="btn-primary opacity-50 cursor-not-allowed" disabled>
            Add Article
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="stat-card">
            <div className="stat-label">Total Articles</div>
            <div className="stat-value">{DEMO_ARTICLES.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Live</div>
            <div className="stat-value text-green-600">{liveCount}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">In Progress</div>
            <div className="stat-value text-amber-600">{pendingCount}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Avg DR</div>
            <div className="stat-value">
              {Math.round(DEMO_ARTICLES.filter(a => a.dr).reduce((sum, a) => sum + (a.dr || 0), 0) / DEMO_ARTICLES.filter(a => a.dr).length)}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Brands</option>
            {DEMO_BRANDS.map(brand => (
              <option key={brand.id} value={brand.id}>{brand.name}</option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Statuses</option>
            <option value="SUBMITTED">Submitted</option>
            <option value="ACCEPTED">Accepted</option>
            <option value="SENT_TO_DEV">Sent to Dev</option>
            <option value="PUBLISHED">Published</option>
            <option value="LIVE">Live</option>
          </select>
        </div>

        {/* Articles Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Brand</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Writer</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">DR</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredArticles.map((article) => (
                  <tr key={article.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium">{article.title}</p>
                        {article.publishedUrl && (
                          <a
                            href={`https://${article.publishedUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-primary hover:underline flex items-center gap-1"
                          >
                            <LinkIcon className="h-3 w-3" />
                            {article.publishedUrl}
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{article.brand}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{article.writer}</td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className="px-2 py-0.5 text-xs font-medium rounded text-white"
                        style={{ backgroundColor: STATUS_COLORS[article.status] }}
                      >
                        {STATUS_LABELS[article.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {article.dr ? (
                        <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                          article.dr >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                          article.dr >= 50 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                          'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                        }`}>
                          {article.dr}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {new Date(article.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

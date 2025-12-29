'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  DocumentTextIcon,
  PlusIcon,
  ClockIcon,
  CheckCircleIcon,
  PaperAirplaneIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline'
import { DEMO_ARTICLES, DEMO_BRANDS, STATUS_COLORS, STATUS_LABELS } from '@/lib/demo-data'

// Filter articles for the demo writer (Sarah Chen - writerId: '3')
const WRITER_ID = '3'
const WRITER_NAME = 'Sarah Chen'

export default function DemoWriterArticlesPage() {
  const [selectedStatus, setSelectedStatus] = useState<string>('all')

  // Get only articles written by this writer
  const writerArticles = DEMO_ARTICLES.filter(a => a.writerId === WRITER_ID)

  const filteredArticles = selectedStatus === 'all'
    ? writerArticles
    : writerArticles.filter(a => a.status === selectedStatus)

  const stats = {
    total: writerArticles.length,
    live: writerArticles.filter(a => a.status === 'LIVE').length,
    pending: writerArticles.filter(a => ['SUBMITTED', 'ACCEPTED', 'SENT_TO_DEV'].includes(a.status)).length,
    published: writerArticles.filter(a => a.status === 'PUBLISHED').length,
  }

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
              <h1 className="page-title">My Articles</h1>
              <p className="text-sm text-muted-foreground">Welcome back, {WRITER_NAME}</p>
            </div>
          </div>
          <button className="btn-primary flex items-center gap-2 opacity-50 cursor-not-allowed" disabled>
            <PlusIcon className="h-4 w-4" />
            New Article
          </button>
        </div>

        {/* Writer Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-2.5 rounded-lg">
                <DocumentTextIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="stat-label">Total Articles</div>
                <div className="stat-value">{stats.total}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 dark:bg-green-900/30 p-2.5 rounded-lg">
                <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="stat-label">Live</div>
                <div className="stat-value text-green-600">{stats.live}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-cyan-100 dark:bg-cyan-900/30 p-2.5 rounded-lg">
                <PaperAirplaneIcon className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <div className="stat-label">Published</div>
                <div className="stat-value text-cyan-600">{stats.published}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-amber-100 dark:bg-amber-900/30 p-2.5 rounded-lg">
                <ClockIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <div className="stat-label">Pending</div>
                <div className="stat-value text-amber-600">{stats.pending}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['all', 'SUBMITTED', 'ACCEPTED', 'SENT_TO_DEV', 'PUBLISHED', 'LIVE'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                selectedStatus === status
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {status === 'all' ? 'All' : STATUS_LABELS[status]}
            </button>
          ))}
        </div>

        {/* Articles List */}
        <div className="space-y-4">
          {filteredArticles.length === 0 ? (
            <div className="card p-8 text-center">
              <DocumentTextIcon className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No articles found</p>
            </div>
          ) : (
            filteredArticles.map((article) => (
              <div key={article.id} className="card p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: STATUS_COLORS[article.status] }}
                      />
                      <h3 className="text-sm font-semibold truncate">{article.title}</h3>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <img
                          src={`https://www.google.com/s2/favicons?domain=${DEMO_BRANDS.find(b => b.name === article.brand)?.domain}&sz=16`}
                          alt=""
                          className="w-3 h-3 rounded"
                        />
                        {article.brand}
                      </span>
                      <span>{new Date(article.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      {article.publishedUrl && (
                        <a
                          href={`https://${article.publishedUrl}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {article.publishedUrl}
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {article.dr && (
                      <span className="px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded">
                        DR {article.dr}
                      </span>
                    )}
                    <span
                      className="px-2 py-0.5 text-xs font-medium rounded text-white"
                      style={{ backgroundColor: STATUS_COLORS[article.status] }}
                    >
                      {STATUS_LABELS[article.status]}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Info Card */}
        <div className="card p-4 mt-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">Writer Dashboard</h3>
          <p className="text-xs text-blue-700 dark:text-blue-400">
            As a writer, you can view and manage your submitted articles. Your articles go through the following workflow:
            Submitted → Accepted → Sent to Dev → Published → Live
          </p>
        </div>
      </div>
    </div>
  )
}

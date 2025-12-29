'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
  BuildingOfficeIcon,
  DevicePhoneMobileIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  LinkIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline'
import { DEMO_BRANDS, DEMO_APPS, DEMO_KEYWORDS, DEMO_ARTICLES, DEMO_BACKLINKS } from '@/lib/demo-data'

export default function DemoBrandDetailPage() {
  const params = useParams()
  const brandId = params.id as string

  const brand = DEMO_BRANDS.find(b => b.id === brandId)
  const brandApps = DEMO_APPS.filter(app => app.brandId === brandId)
  const brandKeywords = DEMO_KEYWORDS.filter(kw => kw.brand === brand?.name)
  const brandArticles = DEMO_ARTICLES.filter(a => a.brand === brand?.name)
  const brandBacklinks = DEMO_BACKLINKS.filter(b => b.brand === brand?.name)

  if (!brand) {
    return (
      <div className="page-container">
        <div className="page-content">
          <div className="card p-8 text-center">
            <p className="text-muted-foreground">Brand not found</p>
            <Link href="/demo/brands" className="text-primary hover:underline mt-2 inline-block">
              Back to Brands
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="page-content">
        {/* Back Link */}
        <Link href="/demo/brands" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeftIcon className="h-4 w-4" />
          Back to Brands
        </Link>

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <img
            src={`https://www.google.com/s2/favicons?domain=${brand.domain}&sz=64`}
            alt={`${brand.name} favicon`}
            className="w-16 h-16 rounded-lg"
          />
          <div>
            <h1 className="page-title">{brand.name}</h1>
            <a
              href={`https://${brand.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline"
            >
              {brand.domain}
            </a>
            {brand.description && (
              <p className="text-sm text-muted-foreground mt-1">{brand.description}</p>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-2.5 rounded-lg">
                <DevicePhoneMobileIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="stat-label">Apps</div>
                <div className="stat-value">{brand.apps}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 dark:bg-purple-900/30 p-2.5 rounded-lg">
                <MagnifyingGlassIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <div className="stat-label">Keywords</div>
                <div className="stat-value">{brand.keywords}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 dark:bg-green-900/30 p-2.5 rounded-lg">
                <DocumentTextIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="stat-label">Articles</div>
                <div className="stat-value">{brand.articles}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-amber-100 dark:bg-amber-900/30 p-2.5 rounded-lg">
                <LinkIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <div className="stat-label">Backlinks</div>
                <div className="stat-value">{brand.backlinks}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Apps Section */}
        <div className="card p-4 mb-6">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <DevicePhoneMobileIcon className="h-5 w-5 text-blue-600" />
            Apps ({brandApps.length})
          </h3>
          {brandApps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {brandApps.map(app => (
                <div key={app.id} className="p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{app.icon}</span>
                    <span className="font-medium text-sm">{app.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{app.platform}</span>
                    <span>{app.keywords} keywords</span>
                    <span>Avg #{app.avgPosition.toFixed(1)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No apps tracked</p>
          )}
        </div>

        {/* Keywords Section */}
        <div className="card p-4 mb-6">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <MagnifyingGlassIcon className="h-5 w-5 text-purple-600" />
            Top Keywords ({brandKeywords.length})
          </h3>
          {brandKeywords.length > 0 ? (
            <div className="space-y-2">
              {brandKeywords.slice(0, 5).map(kw => (
                <div key={kw.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium">{kw.keyword}</p>
                    <p className="text-xs text-muted-foreground">{kw.url}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{kw.volume.toLocaleString()} vol</span>
                    <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                      kw.position <= 3 ? 'bg-green-100 text-green-700' :
                      kw.position <= 10 ? 'bg-blue-100 text-blue-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      #{kw.position}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No keywords tracked</p>
          )}
        </div>

        {/* Articles & Backlinks Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Articles */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <DocumentTextIcon className="h-5 w-5 text-green-600" />
              Recent Articles ({brandArticles.length})
            </h3>
            {brandArticles.length > 0 ? (
              <div className="space-y-2">
                {brandArticles.slice(0, 4).map(article => (
                  <div key={article.id} className="py-2 border-b border-border last:border-0">
                    <p className="text-sm font-medium truncate">{article.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{article.writer}</span>
                      <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                        article.status === 'LIVE' ? 'bg-green-100 text-green-700' :
                        article.status === 'PUBLISHED' ? 'bg-cyan-100 text-cyan-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {article.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No articles</p>
            )}
          </div>

          {/* Backlinks */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <LinkIcon className="h-5 w-5 text-amber-600" />
              Recent Backlinks ({brandBacklinks.length})
            </h3>
            {brandBacklinks.length > 0 ? (
              <div className="space-y-2">
                {brandBacklinks.slice(0, 4).map(link => (
                  <div key={link.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-2">
                      <img
                        src={`https://www.google.com/s2/favicons?domain=${link.domain}&sz=16`}
                        alt=""
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-sm font-medium">{link.domain}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-700 rounded">
                        DR {link.dr}
                      </span>
                      <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                        link.status === 'LIVE' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {link.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No backlinks</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

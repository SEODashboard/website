'use client'

import { DocumentChartBarIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { DEMO_BRANDS, DEMO_ARTICLES, DEMO_BACKLINKS, DEMO_KEYWORDS } from '@/lib/demo-data'

export default function ReportPage() {
  const totalArticles = DEMO_ARTICLES.length
  const liveArticles = DEMO_ARTICLES.filter(a => a.status === 'LIVE').length
  const totalBacklinks = DEMO_BACKLINKS.length
  const totalSpend = DEMO_BACKLINKS.reduce((sum, b) => sum + b.price, 0)
  const avgDR = Math.round(DEMO_BACKLINKS.reduce((sum, b) => sum + b.dr, 0) / DEMO_BACKLINKS.length)

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Monthly Report</h1>
          <p className="text-muted-foreground text-sm">January 2025 Performance Summary</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
          <ArrowDownTrayIcon className="w-4 h-4" />
          Export PDF
        </button>
      </div>

      {/* Executive Summary */}
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <DocumentChartBarIcon className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">Executive Summary</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-3xl font-bold text-primary">{DEMO_BRANDS.length}</div>
            <div className="text-sm text-muted-foreground">Active Brands</div>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-3xl font-bold text-emerald-600">{liveArticles}</div>
            <div className="text-sm text-muted-foreground">Articles Published</div>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-3xl font-bold text-blue-600">{totalBacklinks}</div>
            <div className="text-sm text-muted-foreground">Backlinks Acquired</div>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-3xl font-bold text-amber-600">${totalSpend.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Link Spend</div>
          </div>
        </div>
      </div>

      {/* Content Performance */}
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Content Performance</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Total Articles</span>
            <span className="font-semibold">{totalArticles}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Published & Live</span>
            <span className="font-semibold text-emerald-600">{liveArticles}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">In Pipeline</span>
            <span className="font-semibold text-amber-600">{totalArticles - liveArticles}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Avg. Placement DR</span>
            <span className="font-semibold">{avgDR}</span>
          </div>
        </div>
      </div>

      {/* Keyword Rankings */}
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Top Keyword Movements</h2>
        <div className="space-y-3">
          {DEMO_KEYWORDS.slice(0, 5).map(kw => {
            const change = kw.previousPosition - kw.position
            return (
              <div key={kw.id} className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">{kw.keyword}</div>
                  <div className="text-xs text-muted-foreground">{kw.brand}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm">#{kw.position}</span>
                  <span className={`text-xs font-medium ${change > 0 ? 'text-emerald-600' : change < 0 ? 'text-rose-600' : 'text-muted-foreground'}`}>
                    {change > 0 ? `+${change}` : change}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Brand Summary */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Brand Summary</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Brand</th>
                <th className="text-right py-2 text-xs font-medium text-muted-foreground">Keywords</th>
                <th className="text-right py-2 text-xs font-medium text-muted-foreground">Articles</th>
                <th className="text-right py-2 text-xs font-medium text-muted-foreground">Backlinks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {DEMO_BRANDS.slice(0, 5).map(brand => (
                <tr key={brand.id}>
                  <td className="py-2 font-medium text-sm">{brand.name}</td>
                  <td className="py-2 text-right text-sm">{brand.keywords}</td>
                  <td className="py-2 text-right text-sm">{brand.articles}</td>
                  <td className="py-2 text-right text-sm">{brand.backlinks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

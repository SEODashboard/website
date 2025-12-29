'use client'

import { BoltIcon } from '@heroicons/react/24/outline'
import { DEMO_PAGESPEED } from '@/lib/demo-data'

function ScoreCircle({ score, label }: { score: number; label: string }) {
  const color = score >= 90 ? 'text-green-500' : score >= 50 ? 'text-amber-500' : 'text-red-500'
  const bgColor = score >= 90 ? 'bg-green-500' : score >= 50 ? 'bg-amber-500' : 'bg-red-500'

  return (
    <div className="text-center">
      <div className={`relative w-16 h-16 mx-auto mb-2`}>
        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
          <path
            className="text-muted/30"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className={color}
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={`${score}, 100`}
            strokeLinecap="round"
            fill="none"
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <span className={`absolute inset-0 flex items-center justify-center text-lg font-bold ${color}`}>
          {score}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}

export default function DemoPageSpeedPage() {
  const avgPerformance = Math.round(DEMO_PAGESPEED.reduce((sum, p) => sum + p.performance, 0) / DEMO_PAGESPEED.length)
  const avgAccessibility = Math.round(DEMO_PAGESPEED.reduce((sum, p) => sum + p.accessibility, 0) / DEMO_PAGESPEED.length)
  const avgBestPractices = Math.round(DEMO_PAGESPEED.reduce((sum, p) => sum + p.bestPractices, 0) / DEMO_PAGESPEED.length)
  const avgSeo = Math.round(DEMO_PAGESPEED.reduce((sum, p) => sum + p.seo, 0) / DEMO_PAGESPEED.length)

  return (
    <div className="page-container">
      <div className="page-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <BoltIcon className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <h1 className="page-title">PageSpeed Insights</h1>
              <p className="text-sm text-muted-foreground">{DEMO_PAGESPEED.length} sites monitored</p>
            </div>
          </div>
          <button className="btn-primary opacity-50 cursor-not-allowed" disabled>
            Run Audit
          </button>
        </div>

        {/* Average Scores */}
        <div className="card p-6 mb-6">
          <h3 className="text-sm font-semibold mb-4 text-center">Average Scores Across All Sites</h3>
          <div className="flex justify-center gap-8">
            <ScoreCircle score={avgPerformance} label="Performance" />
            <ScoreCircle score={avgAccessibility} label="Accessibility" />
            <ScoreCircle score={avgBestPractices} label="Best Practices" />
            <ScoreCircle score={avgSeo} label="SEO" />
          </div>
        </div>

        {/* Sites Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Site</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Performance</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Accessibility</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Best Practices</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">SEO</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">LCP</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">FCP</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">CLS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {DEMO_PAGESPEED.map((site) => (
                  <tr key={site.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={`https://www.google.com/s2/favicons?domain=${site.url}&sz=16`}
                          alt=""
                          className="w-4 h-4 rounded"
                        />
                        <div>
                          <p className="text-sm font-medium">{site.url}</p>
                          <p className="text-xs text-muted-foreground">{site.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                        site.performance >= 90 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        site.performance >= 50 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {site.performance}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                        site.accessibility >= 90 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        site.accessibility >= 50 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {site.accessibility}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                        site.bestPractices >= 90 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        site.bestPractices >= 50 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {site.bestPractices}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                        site.seo >= 90 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        site.seo >= 50 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {site.seo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-sm font-medium ${
                        site.lcp <= 2.5 ? 'text-green-600' :
                        site.lcp <= 4 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {site.lcp}s
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-sm font-medium ${
                        site.fcp <= 1.8 ? 'text-green-600' :
                        site.fcp <= 3 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {site.fcp}s
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-sm font-medium ${
                        site.cls <= 0.1 ? 'text-green-600' :
                        site.cls <= 0.25 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {site.cls.toFixed(2)}
                      </span>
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

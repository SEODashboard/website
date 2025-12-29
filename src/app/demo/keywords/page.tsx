'use client'

import { useState } from 'react'
import { MagnifyingGlassIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline'
import { DEMO_KEYWORDS, DEMO_BRANDS } from '@/lib/demo-data'

export default function DemoKeywordsPage() {
  const [selectedBrand, setSelectedBrand] = useState<string>('all')
  const [search, setSearch] = useState('')

  const filteredKeywords = DEMO_KEYWORDS.filter(kw => {
    const matchesBrand = selectedBrand === 'all' || kw.brand === DEMO_BRANDS.find(b => b.id === selectedBrand)?.name
    const matchesSearch = kw.keyword.toLowerCase().includes(search.toLowerCase())
    return matchesBrand && matchesSearch
  })

  const top10Count = filteredKeywords.filter(kw => kw.position <= 10).length
  const avgPosition = filteredKeywords.length > 0
    ? (filteredKeywords.reduce((sum, kw) => sum + kw.position, 0) / filteredKeywords.length).toFixed(1)
    : '0'

  return (
    <div className="page-container">
      <div className="page-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <MagnifyingGlassIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h1 className="page-title">Keywords</h1>
              <p className="text-sm text-muted-foreground">{filteredKeywords.length} keywords tracked</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="stat-card">
            <div className="stat-label">Total Keywords</div>
            <div className="stat-value">{filteredKeywords.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Top 10 Rankings</div>
            <div className="stat-value text-green-600">{top10Count}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Avg Position</div>
            <div className="stat-value">{avgPosition}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Volume</div>
            <div className="stat-value">{filteredKeywords.reduce((sum, kw) => sum + kw.volume, 0).toLocaleString()}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Search keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field flex-1"
          />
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
        </div>

        {/* Keywords Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Keyword</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Brand</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Position</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Change</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Volume</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Difficulty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredKeywords.map((kw) => {
                  const change = kw.previousPosition - kw.position
                  return (
                    <tr key={kw.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm font-medium">{kw.keyword}</p>
                          <p className="text-xs text-muted-foreground">{kw.url}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{kw.brand}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                          kw.position <= 3 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                          kw.position <= 10 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                          kw.position <= 20 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          #{kw.position}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {change !== 0 && (
                          <span className={`flex items-center justify-center gap-1 text-sm font-medium ${
                            change > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {change > 0 ? (
                              <ArrowTrendingUpIcon className="h-4 w-4" />
                            ) : (
                              <ArrowTrendingDownIcon className="h-4 w-4" />
                            )}
                            {Math.abs(change)}
                          </span>
                        )}
                        {change === 0 && <span className="text-muted-foreground">-</span>}
                      </td>
                      <td className="px-4 py-3 text-sm text-center">{kw.volume.toLocaleString()}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                kw.difficulty >= 70 ? 'bg-red-500' :
                                kw.difficulty >= 50 ? 'bg-amber-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${kw.difficulty}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-6">{kw.difficulty}</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

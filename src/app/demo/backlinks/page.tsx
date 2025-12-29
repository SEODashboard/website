'use client'

import { useState } from 'react'
import { LinkIcon, CheckCircleIcon, ClockIcon } from '@heroicons/react/24/outline'
import { DEMO_BACKLINKS, DEMO_BRANDS } from '@/lib/demo-data'

export default function DemoBacklinksPage() {
  const [selectedBrand, setSelectedBrand] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')

  const filteredBacklinks = DEMO_BACKLINKS.filter(link => {
    const matchesBrand = selectedBrand === 'all' || link.brand === DEMO_BRANDS.find(b => b.id === selectedBrand)?.name
    const matchesStatus = selectedStatus === 'all' || link.status === selectedStatus
    return matchesBrand && matchesStatus
  })

  const liveCount = DEMO_BACKLINKS.filter(b => b.status === 'LIVE').length
  const totalSpent = DEMO_BACKLINKS.reduce((sum, b) => sum + b.price, 0)
  const avgDR = Math.round(DEMO_BACKLINKS.reduce((sum, b) => sum + b.dr, 0) / DEMO_BACKLINKS.length)

  return (
    <div className="page-container">
      <div className="page-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
              <LinkIcon className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h1 className="page-title">Backlinks</h1>
              <p className="text-sm text-muted-foreground">{filteredBacklinks.length} backlinks tracked</p>
            </div>
          </div>
          <button className="btn-primary opacity-50 cursor-not-allowed" disabled>
            Add Backlink
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="stat-card">
            <div className="stat-label">Total Backlinks</div>
            <div className="stat-value">{DEMO_BACKLINKS.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Live</div>
            <div className="stat-value text-green-600">{liveCount}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Spent</div>
            <div className="stat-value">${totalSpent.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Avg DR</div>
            <div className="stat-value">{avgDR}</div>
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
            <option value="LIVE">Live</option>
            <option value="PENDING">Pending</option>
          </select>
        </div>

        {/* Backlinks Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Domain</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Target URL</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Brand</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">DR</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Price</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Published</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredBacklinks.map((link) => (
                  <tr key={link.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={`https://www.google.com/s2/favicons?domain=${link.domain}&sz=16`}
                          alt=""
                          className="w-4 h-4 rounded"
                        />
                        <a
                          href={`https://${link.domain}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          {link.domain}
                        </a>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground truncate max-w-[200px]">
                      {link.targetUrl}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{link.brand}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                        link.dr >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        link.dr >= 50 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                      }`}>
                        {link.dr}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {link.status === 'LIVE' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          <CheckCircleIcon className="h-3 w-3" />
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                          <ClockIcon className="h-3 w-3" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-center font-medium">
                      {link.price > 0 ? `$${link.price}` : 'Free'}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {link.publishedOn
                        ? new Date(link.publishedOn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                        : '-'
                      }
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

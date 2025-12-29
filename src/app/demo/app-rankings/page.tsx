'use client'

import { useState } from 'react'
import { DevicePhoneMobileIcon, ChartBarIcon, ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline'
import { DEMO_APPS, DEMO_BRANDS } from '@/lib/demo-data'

export default function DemoAppRankingsPage() {
  const [selectedBrand, setSelectedBrand] = useState<string>('all')

  const filteredApps = selectedBrand === 'all'
    ? DEMO_APPS
    : DEMO_APPS.filter(app => app.brandId === selectedBrand)

  const totalKeywords = filteredApps.reduce((sum, app) => sum + app.keywords, 0)
  const avgPosition = filteredApps.length > 0
    ? (filteredApps.reduce((sum, app) => sum + app.avgPosition, 0) / filteredApps.length).toFixed(1)
    : '0'

  return (
    <div className="page-container">
      <div className="page-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <DevicePhoneMobileIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="page-title">App Rankings</h1>
              <p className="text-sm text-muted-foreground">{filteredApps.length} apps tracked</p>
            </div>
          </div>
          <button className="btn-primary opacity-50 cursor-not-allowed" disabled>
            Upload Rankings
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-2.5 rounded-lg">
                <DevicePhoneMobileIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="stat-label">Total Apps</div>
                <div className="stat-value">{filteredApps.length}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 dark:bg-purple-900/30 p-2.5 rounded-lg">
                <ChartBarIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <div className="stat-label">Tracked Keywords</div>
                <div className="stat-value">{totalKeywords.toLocaleString()}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 dark:bg-green-900/30 p-2.5 rounded-lg">
                <ArrowUpIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="stat-label">Avg Position</div>
                <div className="stat-value">{avgPosition}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-amber-100 dark:bg-amber-900/30 p-2.5 rounded-lg">
                <ArrowDownIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <div className="stat-label">Top 10 KWs</div>
                <div className="stat-value">187</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-6">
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

        {/* Apps Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">App</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Brand</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Platform</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Keywords</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Avg Position</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{app.icon}</span>
                        <span className="text-sm font-medium">{app.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{app.brand}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                        app.platform === 'iOS' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                        app.platform === 'Android' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        app.platform === 'Web' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                        'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                      }`}>
                        {app.platform}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-center font-medium">{app.keywords}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                        app.avgPosition <= 3 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        app.avgPosition <= 10 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                      }`}>
                        #{app.avgPosition.toFixed(1)}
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

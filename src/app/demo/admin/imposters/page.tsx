'use client'

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { DEMO_IMPOSTERS, STATUS_COLORS, STATUS_LABELS } from '@/lib/demo-data'

export default function AdminImpostersPage() {
  const imposters = [...DEMO_IMPOSTERS].sort((a, b) =>
    new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime()
  )

  const stats = {
    total: imposters.length,
    pending: imposters.filter(i => i.status === 'PENDING').length,
    reported: imposters.filter(i => i.status === 'REPORTED').length,
    resolved: imposters.filter(i => i.status === 'RESOLVED').length,
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Imposter Domains</h1>
        <p className="text-muted-foreground text-sm">Monitor and report trademark violations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold">{stats.total}</div>
          <div className="text-xs text-muted-foreground">Total Detected</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-amber-700">{stats.pending}</div>
          <div className="text-xs text-amber-600">Pending</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-blue-700">{stats.reported}</div>
          <div className="text-xs text-blue-600">Reported</div>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-emerald-700">{stats.resolved}</div>
          <div className="text-xs text-emerald-600">Resolved</div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Domain</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Brand</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Type</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Similarity</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Detected</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {imposters.map(imposter => (
              <tr key={imposter.id} className="hover:bg-muted/30">
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <ExclamationTriangleIcon className="w-4 h-4 text-rose-500" />
                    <span className="font-medium text-sm">{imposter.domain}</span>
                  </div>
                </td>
                <td className="p-3 text-sm">{imposter.brand}</td>
                <td className="p-3 text-sm text-muted-foreground">{imposter.type}</td>
                <td className="p-3">
                  <span className={`font-semibold ${imposter.similarity >= 90 ? 'text-rose-600' : 'text-amber-600'}`}>
                    {imposter.similarity}%
                  </span>
                </td>
                <td className="p-3">
                  <span
                    className="px-2 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${STATUS_COLORS[imposter.status]}20`,
                      color: STATUS_COLORS[imposter.status]
                    }}
                  >
                    {STATUS_LABELS[imposter.status]}
                  </span>
                </td>
                <td className="p-3 text-sm text-muted-foreground">{imposter.detectedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

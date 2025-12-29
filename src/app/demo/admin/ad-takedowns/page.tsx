'use client'

import { MegaphoneIcon } from '@heroicons/react/24/outline'
import { DEMO_AD_TAKEDOWNS, STATUS_COLORS, STATUS_LABELS } from '@/lib/demo-data'

export default function AdminAdTakedownsPage() {
  const takedowns = [...DEMO_AD_TAKEDOWNS].sort((a, b) =>
    new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime()
  )

  const stats = {
    total: takedowns.length,
    pending: takedowns.filter(t => t.status === 'PENDING').length,
    reported: takedowns.filter(t => t.status === 'REPORTED').length,
    resolved: takedowns.filter(t => t.status === 'RESOLVED').length,
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Ad Takedowns</h1>
        <p className="text-muted-foreground text-sm">Track trademark ad violations across platforms</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold">{stats.total}</div>
          <div className="text-xs text-muted-foreground">Total Violations</div>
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
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Platform</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Keyword</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Advertiser</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Brand</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Reported</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {takedowns.map(takedown => (
              <tr key={takedown.id} className="hover:bg-muted/30">
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <MegaphoneIcon className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium text-sm">{takedown.platform}</span>
                  </div>
                </td>
                <td className="p-3 text-sm">{takedown.keyword}</td>
                <td className="p-3 text-sm text-muted-foreground">{takedown.advertiser}</td>
                <td className="p-3 text-sm">{takedown.brand}</td>
                <td className="p-3">
                  <span
                    className="px-2 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${STATUS_COLORS[takedown.status]}20`,
                      color: STATUS_COLORS[takedown.status]
                    }}
                  >
                    {STATUS_LABELS[takedown.status]}
                  </span>
                </td>
                <td className="p-3 text-sm text-muted-foreground">{takedown.reportedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

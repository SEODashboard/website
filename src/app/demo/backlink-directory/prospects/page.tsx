'use client'

import { DEMO_PROSPECTS, STATUS_COLORS, STATUS_LABELS } from '@/lib/demo-data'

const STATUS_ORDER = ['NOT_CONTACTED', 'CONTACTED', 'RESPONDED', 'NEGOTIATING', 'DEAL_LOCKED', 'NO_RESPONSE']

export default function ProspectsPage() {
  const prospects = [...DEMO_PROSPECTS].sort((a, b) => {
    return STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status)
  })

  const stats = {
    total: prospects.length,
    notContacted: prospects.filter(p => p.status === 'NOT_CONTACTED').length,
    contacted: prospects.filter(p => p.status === 'CONTACTED').length,
    responded: prospects.filter(p => p.status === 'RESPONDED').length,
    negotiating: prospects.filter(p => p.status === 'NEGOTIATING').length,
    dealLocked: prospects.filter(p => p.status === 'DEAL_LOCKED').length,
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Prospects Pipeline</h1>
        <p className="text-muted-foreground text-sm">Track outreach and deal progress</p>
      </div>

      {/* Funnel Stats */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {[
          { label: 'Not Contacted', value: stats.notContacted, color: 'bg-slate-100' },
          { label: 'Contacted', value: stats.contacted, color: 'bg-blue-100' },
          { label: 'Responded', value: stats.responded, color: 'bg-purple-100' },
          { label: 'Negotiating', value: stats.negotiating, color: 'bg-amber-100' },
          { label: 'Deal Locked', value: stats.dealLocked, color: 'bg-emerald-100' },
        ].map(stat => (
          <div key={stat.label} className={`${stat.color} rounded-lg p-4 text-center`}>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Domain</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">DR</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Niche</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Last Contacted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {prospects.map(prospect => (
              <tr key={prospect.id} className="hover:bg-muted/30">
                <td className="p-3 font-medium text-sm">{prospect.domain}</td>
                <td className="p-3">
                  <span className={`font-semibold ${prospect.dr >= 80 ? 'text-emerald-600' : prospect.dr >= 50 ? 'text-amber-600' : 'text-muted-foreground'}`}>
                    {prospect.dr}
                  </span>
                </td>
                <td className="p-3 text-sm">{prospect.niche}</td>
                <td className="p-3">
                  <span
                    className="px-2 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${STATUS_COLORS[prospect.status] || '#94a3b8'}20`,
                      color: STATUS_COLORS[prospect.status] || '#94a3b8'
                    }}
                  >
                    {STATUS_LABELS[prospect.status] || prospect.status}
                  </span>
                </td>
                <td className="p-3 text-sm text-muted-foreground">{prospect.lastContacted || 'Never'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

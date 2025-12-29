'use client'

import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import { DEMO_PROSPECTS } from '@/lib/demo-data'

export default function DomainsPage() {
  const domains = [...DEMO_PROSPECTS].sort((a, b) => b.dr - a.dr)

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">All Domains</h1>
        <p className="text-muted-foreground text-sm">{domains.length} domains in directory</p>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Domain</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">DR</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Niche</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Monthly Traffic</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Contact Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {domains.map(domain => (
              <tr key={domain.id} className="hover:bg-muted/30">
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{domain.domain}</span>
                    <ArrowTopRightOnSquareIcon className="w-3 h-3 text-muted-foreground" />
                  </div>
                </td>
                <td className="p-3">
                  <span className={`font-semibold ${domain.dr >= 80 ? 'text-emerald-600' : domain.dr >= 50 ? 'text-amber-600' : 'text-muted-foreground'}`}>
                    {domain.dr}
                  </span>
                </td>
                <td className="p-3 text-sm">{domain.niche}</td>
                <td className="p-3 text-sm text-muted-foreground">{domain.monthlyTraffic}</td>
                <td className="p-3 text-sm text-muted-foreground">{domain.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

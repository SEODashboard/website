'use client'

import Link from 'next/link'
import { use } from 'react'
import { ArrowLeftIcon, MegaphoneIcon } from '@heroicons/react/24/outline'
import { DEMO_BRANDS, DEMO_AD_TAKEDOWNS, STATUS_COLORS, STATUS_LABELS } from '@/lib/demo-data'

export default function BrandAdTakedownsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const brand = DEMO_BRANDS.find(b => b.id === id)
  const takedowns = DEMO_AD_TAKEDOWNS.filter(t => t.brandId === id)

  if (!brand) {
    return <div className="p-8 text-center text-muted-foreground">Brand not found</div>
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link href={`/demo/brands/${id}`} className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeftIcon className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">{brand.name} Ad Takedowns</h1>
          <p className="text-muted-foreground text-sm">{takedowns.length} trademark violations reported</p>
        </div>
      </div>

      {takedowns.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <MegaphoneIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No ad violations detected for this brand</p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Platform</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Keyword</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Advertiser</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Reported</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {takedowns.map(takedown => (
                <tr key={takedown.id} className="hover:bg-muted/30">
                  <td className="p-3 font-medium text-sm">{takedown.platform}</td>
                  <td className="p-3 text-sm">{takedown.keyword}</td>
                  <td className="p-3 text-sm text-muted-foreground">{takedown.advertiser}</td>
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
      )}
    </div>
  )
}

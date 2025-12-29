'use client'

import Link from 'next/link'
import { use } from 'react'
import { ArrowLeftIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import { DEMO_BRANDS, DEMO_BACKLINKS, STATUS_COLORS, STATUS_LABELS } from '@/lib/demo-data'

export default function BrandBacklinksPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const brand = DEMO_BRANDS.find(b => b.id === id)
  const backlinks = DEMO_BACKLINKS.filter(b => b.brand === brand?.name)

  if (!brand) {
    return <div className="p-8 text-center text-muted-foreground">Brand not found</div>
  }

  const totalSpend = backlinks.reduce((sum, b) => sum + b.price, 0)

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link href={`/demo/brands/${id}`} className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeftIcon className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">{brand.name} Backlinks</h1>
          <p className="text-muted-foreground text-sm">{backlinks.length} backlinks · ${totalSpend.toLocaleString()} total spend</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Domain</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">DR</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Target URL</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Price</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Published</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {backlinks.map(backlink => (
              <tr key={backlink.id} className="hover:bg-muted/30">
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{backlink.domain}</span>
                    <ArrowTopRightOnSquareIcon className="w-3 h-3 text-muted-foreground" />
                  </div>
                </td>
                <td className="p-3">
                  <span className={`font-semibold ${backlink.dr >= 80 ? 'text-emerald-600' : backlink.dr >= 50 ? 'text-amber-600' : 'text-muted-foreground'}`}>
                    {backlink.dr}
                  </span>
                </td>
                <td className="p-3 text-sm text-muted-foreground truncate max-w-[200px]">{backlink.targetUrl}</td>
                <td className="p-3">
                  <span
                    className="px-2 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${STATUS_COLORS[backlink.status]}20`,
                      color: STATUS_COLORS[backlink.status]
                    }}
                  >
                    {STATUS_LABELS[backlink.status]}
                  </span>
                </td>
                <td className="p-3 text-sm">{backlink.price > 0 ? `$${backlink.price}` : 'Free'}</td>
                <td className="p-3 text-sm text-muted-foreground">{backlink.publishedOn || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

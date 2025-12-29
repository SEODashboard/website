'use client'

import Link from 'next/link'
import { use } from 'react'
import { ArrowLeftIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { DEMO_BRANDS, DEMO_IMPOSTERS, STATUS_COLORS, STATUS_LABELS } from '@/lib/demo-data'

export default function BrandImpostersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const brand = DEMO_BRANDS.find(b => b.id === id)
  const imposters = DEMO_IMPOSTERS.filter(i => i.brandId === id)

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
          <h1 className="text-2xl font-bold">{brand.name} Imposters</h1>
          <p className="text-muted-foreground text-sm">{imposters.length} detected imposters</p>
        </div>
      </div>

      {imposters.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <ExclamationTriangleIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No imposters detected for this brand</p>
        </div>
      ) : (
        <div className="space-y-4">
          {imposters.map(imposter => (
            <div key={imposter.id} className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{imposter.domain}</span>
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${STATUS_COLORS[imposter.status]}20`,
                        color: STATUS_COLORS[imposter.status]
                      }}
                    >
                      {STATUS_LABELS[imposter.status]}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{imposter.type}</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-rose-600">{imposter.similarity}%</div>
                  <div className="text-xs text-muted-foreground">similarity</div>
                </div>
              </div>
              <div className="mt-3 text-xs text-muted-foreground">Detected: {imposter.detectedAt}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

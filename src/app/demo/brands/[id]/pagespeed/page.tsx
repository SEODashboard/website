'use client'

import Link from 'next/link'
import { use } from 'react'
import { ArrowLeftIcon, BoltIcon } from '@heroicons/react/24/outline'
import { DEMO_BRANDS, DEMO_PAGESPEED } from '@/lib/demo-data'

function ScoreCircle({ score, label }: { score: number; label: string }) {
  const color = score >= 90 ? 'text-emerald-600' : score >= 50 ? 'text-amber-600' : 'text-rose-600'
  const bgColor = score >= 90 ? 'bg-emerald-100' : score >= 50 ? 'bg-amber-100' : 'bg-rose-100'

  return (
    <div className="text-center">
      <div className={`w-20 h-20 rounded-full ${bgColor} flex items-center justify-center mx-auto mb-2`}>
        <span className={`text-2xl font-bold ${color}`}>{score}</span>
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  )
}

export default function BrandPagespeedPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const brand = DEMO_BRANDS.find(b => b.id === id)
  const pagespeed = DEMO_PAGESPEED.find(p => p.brand === brand?.name)

  if (!brand) {
    return <div className="p-8 text-center text-muted-foreground">Brand not found</div>
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link href={`/demo/brands/${id}`} className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeftIcon className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">{brand.name} PageSpeed</h1>
          <p className="text-muted-foreground text-sm">{brand.domain}</p>
        </div>
      </div>

      {!pagespeed ? (
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <BoltIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No PageSpeed data available</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-6 text-center">Lighthouse Scores</h2>
            <div className="grid grid-cols-4 gap-4">
              <ScoreCircle score={pagespeed.performance} label="Performance" />
              <ScoreCircle score={pagespeed.accessibility} label="Accessibility" />
              <ScoreCircle score={pagespeed.bestPractices} label="Best Practices" />
              <ScoreCircle score={pagespeed.seo} label="SEO" />
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4">Core Web Vitals</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold">{pagespeed.lcp}s</div>
                <div className="text-sm text-muted-foreground">LCP</div>
                <div className="text-xs text-muted-foreground mt-1">Largest Contentful Paint</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold">{pagespeed.fcp}s</div>
                <div className="text-sm text-muted-foreground">FCP</div>
                <div className="text-xs text-muted-foreground mt-1">First Contentful Paint</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold">{pagespeed.cls}</div>
                <div className="text-sm text-muted-foreground">CLS</div>
                <div className="text-xs text-muted-foreground mt-1">Cumulative Layout Shift</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

'use client'

import Link from 'next/link'
import { BuildingOfficeIcon } from '@heroicons/react/24/outline'
import { DEMO_BRANDS } from '@/lib/demo-data'

export default function DemoBrandsPage() {
  return (
    <div className="page-container">
      <div className="page-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BuildingOfficeIcon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="page-title">Brands</h1>
              <p className="text-sm text-muted-foreground">{DEMO_BRANDS.length} brands total</p>
            </div>
          </div>
          <button className="btn-primary opacity-50 cursor-not-allowed" disabled>
            Add Brand
          </button>
        </div>

        {/* Brands Grid */}
        <div className="grid-cards">
          {DEMO_BRANDS.map((brand) => (
            <Link key={brand.id} href={`/demo/brands/${brand.id}`}>
              <div className="card p-4 hover:shadow-md transition-shadow cursor-pointer h-full">
                <div className="flex items-start gap-3 mb-3">
                  <img
                    src={`https://www.google.com/s2/favicons?domain=${brand.domain}&sz=32`}
                    alt={`${brand.name} favicon`}
                    className="w-8 h-8 rounded flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-foreground truncate">{brand.name}</h3>
                    <p className="text-xs text-primary truncate">{brand.domain}</p>
                  </div>
                </div>

                {brand.description && (
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{brand.description}</p>
                )}

                <div className="grid grid-cols-4 gap-2 text-center border-t border-border pt-3">
                  <div>
                    <p className="text-lg font-semibold text-foreground">{brand.apps}</p>
                    <p className="text-xs text-muted-foreground">Apps</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground">{brand.keywords}</p>
                    <p className="text-xs text-muted-foreground">Keywords</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground">{brand.backlinks}</p>
                    <p className="text-xs text-muted-foreground">Links</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground">{brand.articles}</p>
                    <p className="text-xs text-muted-foreground">Articles</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

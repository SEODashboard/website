'use client'

import Link from 'next/link'
import { use } from 'react'
import { ArrowLeftIcon, DevicePhoneMobileIcon, ComputerDesktopIcon, GlobeAltIcon } from '@heroicons/react/24/outline'
import { DEMO_BRANDS, DEMO_APPS } from '@/lib/demo-data'

const PLATFORM_ICONS: Record<string, typeof DevicePhoneMobileIcon> = {
  iOS: DevicePhoneMobileIcon,
  Android: DevicePhoneMobileIcon,
  Web: GlobeAltIcon,
  Desktop: ComputerDesktopIcon,
}

export default function BrandAppsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const brand = DEMO_BRANDS.find(b => b.id === id)
  const apps = DEMO_APPS.filter(a => a.brandId === id)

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
          <h1 className="text-2xl font-bold">{brand.name} Apps</h1>
          <p className="text-muted-foreground text-sm">{apps.length} apps tracked</p>
        </div>
      </div>

      <div className="grid gap-4">
        {apps.map(app => {
          const Icon = PLATFORM_ICONS[app.platform] || DevicePhoneMobileIcon
          return (
            <div key={app.id} className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-lg">
                    {app.icon}
                  </div>
                  <div>
                    <h3 className="font-medium">{app.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Icon className="w-4 h-4" />
                      <span>{app.platform}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold">{app.keywords}</div>
                  <div className="text-xs text-muted-foreground">keywords</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold">{app.avgPosition.toFixed(1)}</div>
                  <div className="text-xs text-muted-foreground">avg position</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

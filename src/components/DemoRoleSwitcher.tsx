'use client'

import { useDemoRole, DemoRole } from '@/contexts/DemoRoleContext'
import { UserCircleIcon, ShieldCheckIcon, PencilSquareIcon, ChartBarIcon } from '@heroicons/react/24/outline'

const ROLES: { value: DemoRole; label: string; icon: typeof UserCircleIcon; description: string }[] = [
  { value: 'ADMIN', label: 'Admin', icon: ShieldCheckIcon, description: 'Full access to all features' },
  { value: 'SEO', label: 'SEO', icon: ChartBarIcon, description: 'Manage SEO & content' },
  { value: 'WRITER', label: 'Writer', icon: PencilSquareIcon, description: 'Write & submit articles' },
]

export default function DemoRoleSwitcher() {
  const { role, setRole } = useDemoRole()

  return (
    <div className="flex items-center gap-1 p-1 bg-muted/50 rounded-lg">
      {ROLES.map((r) => {
        const Icon = r.icon
        const isActive = role === r.value
        return (
          <button
            key={r.value}
            onClick={() => setRole(r.value)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              isActive
                ? 'bg-white dark:bg-gray-800 text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-white/50 dark:hover:bg-gray-800/50'
            }`}
            title={r.description}
          >
            <Icon className="w-3.5 h-3.5" />
            {r.label}
          </button>
        )
      })}
    </div>
  )
}

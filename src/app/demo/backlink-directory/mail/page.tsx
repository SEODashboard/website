'use client'

import { EnvelopeIcon, EnvelopeOpenIcon, ArrowUturnLeftIcon } from '@heroicons/react/24/outline'
import { DEMO_EMAILS } from '@/lib/demo-data'

const STATUS_ICONS = {
  UNREAD: EnvelopeIcon,
  READ: EnvelopeOpenIcon,
  REPLIED: ArrowUturnLeftIcon,
}

export default function MailPage() {
  const emails = [...DEMO_EMAILS].sort((a, b) =>
    new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime()
  )

  const unreadCount = emails.filter(e => e.status === 'UNREAD').length

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Mail</h1>
        <p className="text-muted-foreground text-sm">{unreadCount} unread messages</p>
      </div>

      <div className="bg-card border border-border rounded-lg divide-y divide-border">
        {emails.map(email => {
          const Icon = STATUS_ICONS[email.status as keyof typeof STATUS_ICONS] || EnvelopeIcon
          const isUnread = email.status === 'UNREAD'

          return (
            <div
              key={email.id}
              className={`p-4 hover:bg-muted/30 transition-colors cursor-pointer ${isUnread ? 'bg-blue-50/50' : ''}`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 mt-0.5 ${isUnread ? 'text-blue-600' : 'text-muted-foreground'}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm ${isUnread ? 'font-semibold' : 'font-medium'}`}>
                      {email.subject}
                    </span>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {email.receivedAt}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    From: {email.from}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {email.domain}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

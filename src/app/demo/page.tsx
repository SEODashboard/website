'use client'

import Link from 'next/link'
import {
  BuildingOfficeIcon,
  DevicePhoneMobileIcon,
  DocumentTextIcon,
  LinkIcon,
  ClockIcon,
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  BoltIcon,
  PencilSquareIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline'
import { useDemoRole } from '@/contexts/DemoRoleContext'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

// Demo data
const OVERVIEW = {
  totalBrands: 10,
  totalApps: 34,
  rankedKeywords: 2561,
  totalBacklinks: 7132,
  avgBacklinkDR: 52,
  liveDeals: 47,
  totalArticles: 1349,
  pendingArticles: 23,
}

const ARTICLE_STATS = {
  thisWeek: 34,
  lastWeek: 28,
  thisMonth: 127,
  lastMonth: 98,
  growthWeek: 21,
  growthMonth: 30,
}

const WEEKLY_PRODUCTION = [
  { week: 'W1', count: 28 },
  { week: 'W2', count: 35 },
  { week: 'W3', count: 42 },
  { week: 'W4', count: 31 },
  { week: 'W5', count: 38 },
  { week: 'W6', count: 45 },
  { week: 'W7', count: 33 },
  { week: 'W8', count: 34 },
]

const RANKING_TRENDS = [
  { date: 'Mon', improvements: 45, drops: 12 },
  { date: 'Tue', improvements: 52, drops: 18 },
  { date: 'Wed', improvements: 38, drops: 8 },
  { date: 'Thu', improvements: 61, drops: 15 },
  { date: 'Fri', improvements: 55, drops: 22 },
  { date: 'Sat', improvements: 28, drops: 7 },
  { date: 'Sun', improvements: 33, drops: 11 },
]

const WRITER_PRODUCTIVITY = [
  { writer: 'Sarah Chen', articles: 47 },
  { writer: 'Mike Johnson', articles: 42 },
  { writer: 'Emma Wilson', articles: 38 },
  { writer: 'James Lee', articles: 35 },
  { writer: 'Lisa Park', articles: 31 },
]

const STATUS_BREAKDOWN = [
  { status: 'SUBMITTED', count: 45 },
  { status: 'ACCEPTED', count: 67 },
  { status: 'SENT_TO_DEV', count: 23 },
  { status: 'PUBLISHED', count: 156 },
  { status: 'LIVE', count: 234 },
  { status: 'REJECTED', count: 12 },
]

const STATUS_COLORS: Record<string, string> = {
  SUBMITTED: '#6366f1',
  ACCEPTED: '#22c55e',
  SENT_TO_DEV: '#f59e0b',
  UNPUBLISHED: '#8b5cf6',
  PUBLISHED: '#06b6d4',
  LIVE: '#10b981',
  REJECTED: '#ef4444',
}

const STATUS_LABELS: Record<string, string> = {
  SUBMITTED: 'Submitted',
  ACCEPTED: 'Accepted',
  SENT_TO_DEV: 'Sent to Dev',
  UNPUBLISHED: 'Unpublished',
  PUBLISHED: 'Published',
  LIVE: 'Live',
  REJECTED: 'Rejected',
}

const RECENT_ARTICLES = [
  { id: '1', title: '10 Best Project Management Tools for 2025', status: 'LIVE', writer: 'Sarah Chen', brand: 'TechNova' },
  { id: '2', title: 'Cloud Security Best Practices Guide', status: 'PUBLISHED', writer: 'Mike Johnson', brand: 'SecureVault' },
  { id: '3', title: 'How to Scale Your SaaS Business', status: 'ACCEPTED', writer: 'Emma Wilson', brand: 'GrowthLabs' },
  { id: '4', title: 'Data Analytics Trends to Watch', status: 'SUBMITTED', writer: 'James Lee', brand: 'AnalyticsPro' },
  { id: '5', title: 'DevOps Automation Guide', status: 'SENT_TO_DEV', writer: 'Lisa Park', brand: 'DevStack' },
]

const TECHNICAL_SEO = {
  avgPerformance: 87,
  avgAccessibility: 94,
  avgBestPractices: 91,
  avgSeo: 96,
}

const BACKLINK_PIPELINE = {
  prospectFunnel: {
    notContacted: 234,
    contacted: 156,
    responded: 67,
    negotiating: 23,
    dealLocked: 12,
  },
  monthlySpend: { total: 12450, count: 23 },
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  href,
  color = 'primary'
}: {
  title: string
  value: string | number
  subtitle?: string
  icon: React.ComponentType<{ className?: string }>
  href?: string
  color?: 'primary' | 'blue' | 'green' | 'amber' | 'purple' | 'rose'
}) {
  const colorClasses = {
    primary: 'text-primary',
    blue: 'text-blue-600 dark:text-blue-400',
    green: 'text-emerald-600 dark:text-emerald-400',
    amber: 'text-amber-600 dark:text-amber-400',
    purple: 'text-purple-600 dark:text-purple-400',
    rose: 'text-rose-600 dark:text-rose-400',
  }

  const content = (
    <div className="bg-card rounded-lg border border-border p-3 hover:shadow-md hover:border-border/80 transition-all duration-200 h-full">
      <div className="flex items-center gap-2">
        <Icon className={`w-4 h-4 ${colorClasses[color]}`} />
        <span className="text-xs text-muted-foreground">{title}</span>
      </div>
      <div className="mt-1.5">
        <p className="text-xl font-semibold text-foreground">{value}</p>
        {subtitle && (
          <p className="text-[10px] text-muted-foreground/70 mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  )

  if (href) {
    return <Link href={href} className="block">{content}</Link>
  }
  return content
}

function SectionHeader({ title, action }: { title: string; action?: { label: string; href: string } }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      {action && (
        <Link
          href={action.href}
          className="text-xs text-primary hover:text-primary/80 font-medium flex items-center gap-0.5 transition-colors"
        >
          {action.label}
          <ArrowRightIcon className="w-3 h-3" />
        </Link>
      )}
    </div>
  )
}

// Writer-specific data
const WRITER_ARTICLES = [
  { id: '1', title: '10 Best Project Management Tools for 2025', status: 'LIVE', brand: 'TechNova', createdAt: '2025-01-15' },
  { id: '2', title: 'Cloud Infrastructure Planning', status: 'LIVE', brand: 'CloudPeak', createdAt: '2025-01-09' },
  { id: '3', title: 'Enterprise Security Compliance', status: 'SUBMITTED', brand: 'SecureVault', createdAt: '2025-01-20' },
  { id: '4', title: 'Growth Marketing Strategies', status: 'ACCEPTED', brand: 'GrowthLabs', createdAt: '2025-01-18' },
  { id: '5', title: 'Data Pipeline Best Practices', status: 'SENT_TO_DEV', brand: 'DataFlow', createdAt: '2025-01-16' },
]

const WRITER_STATUS_BREAKDOWN = [
  { status: 'SUBMITTED', count: 3 },
  { status: 'ACCEPTED', count: 2 },
  { status: 'SENT_TO_DEV', count: 1 },
  { status: 'PUBLISHED', count: 8 },
  { status: 'LIVE', count: 12 },
  { status: 'REJECTED', count: 1 },
]

function WriterDashboard() {
  const pieData = WRITER_STATUS_BREAKDOWN.filter(s => s.count > 0)
  const totalArticles = WRITER_STATUS_BREAKDOWN.reduce((sum, s) => sum + s.count, 0)
  const liveArticles = WRITER_STATUS_BREAKDOWN.filter(s => ['LIVE', 'PUBLISHED'].includes(s.status)).reduce((sum, s) => sum + s.count, 0)
  const pendingArticles = WRITER_STATUS_BREAKDOWN.filter(s => ['SUBMITTED', 'ACCEPTED', 'SENT_TO_DEV'].includes(s.status)).reduce((sum, s) => sum + s.count, 0)

  return (
    <div className="p-6 lg:p-8 max-w-[1200px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
          Welcome back, Writer
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's your content writing progress.
        </p>
      </div>

      {/* Writer Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <DocumentTextIcon className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Total Articles</span>
          </div>
          <p className="text-2xl font-bold">{totalArticles}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircleIcon className="w-4 h-4 text-emerald-600" />
            <span className="text-xs text-muted-foreground">Published</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600">{liveArticles}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <ClockIcon className="w-4 h-4 text-amber-600" />
            <span className="text-xs text-muted-foreground">In Pipeline</span>
          </div>
          <p className="text-2xl font-bold text-amber-600">{pendingArticles}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <PencilSquareIcon className="w-4 h-4 text-blue-600" />
            <span className="text-xs text-muted-foreground">This Month</span>
          </div>
          <p className="text-2xl font-bold text-blue-600">4</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Recent Articles */}
        <div className="bg-card rounded-lg border border-border p-4">
          <SectionHeader title="My Recent Articles" action={{ label: 'View all', href: '/demo/writer/articles' }} />
          <div className="space-y-3">
            {WRITER_ARTICLES.map(article => (
              <div key={article.id} className="flex items-start gap-3 p-2 hover:bg-muted/30 rounded-lg transition-colors">
                <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: STATUS_COLORS[article.status] }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{article.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">{article.brand}</span>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span
                      className="px-1.5 py-0.5 rounded text-[10px] font-medium"
                      style={{
                        backgroundColor: `${STATUS_COLORS[article.status]}20`,
                        color: STATUS_COLORS[article.status]
                      }}
                    >
                      {STATUS_LABELS[article.status]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-card rounded-lg border border-border p-4">
          <SectionHeader title="Article Status" />
          <div className="h-44 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="count" nameKey="status">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.status] || '#64748b'} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [value, STATUS_LABELS[name as string] || name]}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {pieData.map((entry) => (
              <div key={entry.status} className="flex items-center gap-1 text-[10px]">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: STATUS_COLORS[entry.status] }} />
                <span className="text-muted-foreground">{STATUS_LABELS[entry.status]}: {entry.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-lg border border-border p-4">
        <h2 className="text-sm font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/demo/writer/articles"
            className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <DocumentTextIcon className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">View All Articles</span>
          </Link>
          <Link
            href="/demo/brands"
            className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <BuildingOfficeIcon className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium">Browse Brands</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function DemoPage() {
  const { role, userName } = useDemoRole()
  const pieData = STATUS_BREAKDOWN.filter(s => s.count > 0)

  // Show writer dashboard for writers
  if (role === 'WRITER') {
    return <WriterDashboard />
  }

  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
          Welcome back, {userName.split(' ')[0]}
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's what's happening with your SEO portfolio today.
        </p>
      </div>

      {/* Primary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <StatCard
          title="Brands"
          value={OVERVIEW.totalBrands}
          icon={BuildingOfficeIcon}
          href="/demo/brands"
          color="primary"
        />
        <StatCard
          title="Apps"
          value={OVERVIEW.totalApps}
          icon={DevicePhoneMobileIcon}
          href="/demo/app-rankings"
          color="blue"
        />
        <StatCard
          title="Keywords"
          value={OVERVIEW.rankedKeywords.toLocaleString()}
          icon={ChartBarIcon}
          href="/demo/keywords"
          color="purple"
        />
        <StatCard
          title="Articles"
          value={OVERVIEW.totalArticles}
          icon={DocumentTextIcon}
          href="/demo/articles"
          color="green"
        />
        <StatCard
          title="Backlinks"
          value={OVERVIEW.totalBacklinks.toLocaleString()}
          subtitle={`Avg DR ${OVERVIEW.avgBacklinkDR}`}
          icon={LinkIcon}
          href="/demo/backlinks"
          color="amber"
        />
        <StatCard
          title="Pending Review"
          value={OVERVIEW.pendingArticles}
          icon={ClockIcon}
          color="rose"
        />
      </div>

      {/* Performance Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-card rounded-lg border border-border p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">This Week</span>
            <div className={`flex items-center gap-0.5 text-[10px] font-semibold ${
              ARTICLE_STATS.growthWeek >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}>
              {ARTICLE_STATS.growthWeek >= 0 ? <ArrowUpIcon className="w-2.5 h-2.5" /> : <ArrowDownIcon className="w-2.5 h-2.5" />}
              {Math.abs(ARTICLE_STATS.growthWeek)}%
            </div>
          </div>
          <p className="text-xl font-semibold text-foreground">{ARTICLE_STATS.thisWeek}</p>
          <p className="text-[10px] text-muted-foreground">articles created</p>
        </div>

        <div className="bg-card rounded-lg border border-border p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">This Month</span>
            <div className={`flex items-center gap-0.5 text-[10px] font-semibold ${
              ARTICLE_STATS.growthMonth >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}>
              {ARTICLE_STATS.growthMonth >= 0 ? <ArrowUpIcon className="w-2.5 h-2.5" /> : <ArrowDownIcon className="w-2.5 h-2.5" />}
              {Math.abs(ARTICLE_STATS.growthMonth)}%
            </div>
          </div>
          <p className="text-xl font-semibold text-foreground">{ARTICLE_STATS.thisMonth}</p>
          <p className="text-[10px] text-muted-foreground">articles created</p>
        </div>

        <div className="bg-card rounded-lg border border-border p-3">
          <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Writers</span>
          <p className="text-xl font-semibold text-foreground mt-1">8</p>
          <p className="text-[10px] text-muted-foreground">active last 30 days</p>
        </div>

        <div className="bg-card rounded-lg border border-border p-3">
          <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Link Deals</span>
          <p className="text-xl font-semibold text-foreground mt-1">{OVERVIEW.liveDeals}</p>
          <p className="text-[10px] text-muted-foreground">live deals tracked</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-card rounded-lg border border-border p-4">
          <SectionHeader title="Article Production" action={{ label: 'View all', href: '/demo/articles' }} />
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_PRODUCTION} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} className="text-muted-foreground" />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px' }}
                  cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3 }}
                />
                <Bar dataKey="count" name="Articles" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-4">
          <SectionHeader title="Ranking Changes" action={{ label: 'View keywords', href: '/demo/keywords' }} />
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={RANKING_TRENDS} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} className="text-muted-foreground" />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} className="text-muted-foreground" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="improvements" name="Gains" stackId="1" stroke="#22c55e" fill="#22c55e" fillOpacity={0.2} />
                <Area type="monotone" dataKey="drops" name="Drops" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-card rounded-lg border border-border p-4">
          <SectionHeader title="Top Writers" action={{ label: 'View all', href: '/demo/admin/users' }} />
          <div className="space-y-2">
            {WRITER_PRODUCTIVITY.map((writer, idx) => (
              <div key={writer.writer} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    idx === 0 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                    idx === 1 ? 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300' :
                    idx === 2 ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {idx + 1}
                  </div>
                  <span className="text-xs font-medium text-foreground truncate max-w-[100px]">{writer.writer}</span>
                </div>
                <span className="text-xs text-muted-foreground">{writer.articles}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-4">
          <SectionHeader title="Article Pipeline" />
          <div className="h-36 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={35} outerRadius={55} paddingAngle={3} dataKey="count" nameKey="status">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.status] || '#64748b'} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [value, STATUS_LABELS[name as string] || name]}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {pieData.slice(0, 4).map((entry) => (
              <div key={entry.status} className="flex items-center gap-1 text-[10px]">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[entry.status] }} />
                <span className="text-muted-foreground">{STATUS_LABELS[entry.status]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-4">
          <SectionHeader title="Recent Articles" action={{ label: 'View all', href: '/demo/articles' }} />
          <div className="space-y-2">
            {RECENT_ARTICLES.map((article) => (
              <div key={article.id} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: STATUS_COLORS[article.status] }} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{article.title}</p>
                  <p className="text-[10px] text-muted-foreground">{article.brand} · {article.writer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Link href="/demo/pagespeed" className="bg-card rounded-lg border border-border p-4 hover:shadow-md transition-all">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-amber-500/10">
              <BoltIcon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Technical SEO</h3>
              <p className="text-[10px] text-muted-foreground">PageSpeed & Core Web Vitals</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Perf', value: TECHNICAL_SEO.avgPerformance },
              { label: 'A11y', value: TECHNICAL_SEO.avgAccessibility },
              { label: 'BP', value: TECHNICAL_SEO.avgBestPractices },
              { label: 'SEO', value: TECHNICAL_SEO.avgSeo },
            ].map((metric) => (
              <div key={metric.label} className="text-center">
                <div className={`text-lg font-semibold ${
                  metric.value >= 90 ? 'text-emerald-600' :
                  metric.value >= 50 ? 'text-amber-600' : 'text-rose-600'
                }`}>
                  {metric.value}
                </div>
                <div className="text-[10px] text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>
        </Link>

        <Link href="/demo/backlinks" className="bg-card rounded-lg border border-border p-4 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-blue-500/10">
                <LinkIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Link Pipeline</h3>
                <p className="text-[10px] text-muted-foreground">Prospect funnel status</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-base font-semibold text-emerald-600">
                ${BACKLINK_PIPELINE.monthlySpend.total.toLocaleString()}
              </div>
              <div className="text-[10px] text-muted-foreground">this month</div>
            </div>
          </div>
          <div className="flex gap-1.5">
            {[
              { label: 'New', value: BACKLINK_PIPELINE.prospectFunnel.notContacted, color: 'bg-slate-100 dark:bg-slate-800' },
              { label: 'Contacted', value: BACKLINK_PIPELINE.prospectFunnel.contacted, color: 'bg-blue-100 dark:bg-blue-900/30' },
              { label: 'Responded', value: BACKLINK_PIPELINE.prospectFunnel.responded, color: 'bg-purple-100 dark:bg-purple-900/30' },
              { label: 'Negotiating', value: BACKLINK_PIPELINE.prospectFunnel.negotiating, color: 'bg-amber-100 dark:bg-amber-900/30' },
              { label: 'Locked', value: BACKLINK_PIPELINE.prospectFunnel.dealLocked, color: 'bg-emerald-100 dark:bg-emerald-900/30' },
            ].map((stage) => (
              <div key={stage.label} className={`flex-1 text-center p-2 rounded ${stage.color}`}>
                <div className="text-sm font-semibold text-foreground">{stage.value}</div>
                <div className="text-[9px] text-muted-foreground">{stage.label}</div>
              </div>
            ))}
          </div>
        </Link>
      </div>
    </div>
  )
}

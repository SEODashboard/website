'use client'

import Link from 'next/link'
import {
  BuildingOfficeIcon,
  DevicePhoneMobileIcon,
  DocumentTextIcon,
  LinkIcon,
  ClockIcon,
  UserGroupIcon,
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  BoltIcon,
  ExclamationTriangleIcon,
  ShieldExclamationIcon,
  EnvelopeIcon,
  CalendarDaysIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline'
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

// 10 Imaginary Brands
const DEMO_BRANDS = [
  { id: '1', name: 'TechNova', domain: 'technova.io', apps: 4, keywords: 287, articles: 156, backlinks: 892 },
  { id: '2', name: 'CloudPeak', domain: 'cloudpeak.com', apps: 3, keywords: 198, articles: 89, backlinks: 534 },
  { id: '3', name: 'DataFlow', domain: 'dataflow.dev', apps: 5, keywords: 342, articles: 203, backlinks: 1247 },
  { id: '4', name: 'SecureVault', domain: 'securevault.io', apps: 2, keywords: 156, articles: 78, backlinks: 423 },
  { id: '5', name: 'GrowthLabs', domain: 'growthlabs.co', apps: 3, keywords: 234, articles: 134, backlinks: 678 },
  { id: '6', name: 'MarketPulse', domain: 'marketpulse.ai', apps: 2, keywords: 178, articles: 92, backlinks: 389 },
  { id: '7', name: 'DevStack', domain: 'devstack.tools', apps: 6, keywords: 412, articles: 187, backlinks: 956 },
  { id: '8', name: 'SalesForge', domain: 'salesforge.io', apps: 3, keywords: 267, articles: 145, backlinks: 723 },
  { id: '9', name: 'AnalyticsPro', domain: 'analyticspro.com', apps: 4, keywords: 298, articles: 167, backlinks: 834 },
  { id: '10', name: 'AutomateHub', domain: 'automatehub.io', apps: 2, keywords: 189, articles: 98, backlinks: 456 },
]

// Calculate totals from brands
const OVERVIEW = {
  totalBrands: DEMO_BRANDS.length,
  totalApps: DEMO_BRANDS.reduce((sum, b) => sum + b.apps, 0),
  rankedKeywords: DEMO_BRANDS.reduce((sum, b) => sum + b.keywords, 0),
  totalBacklinks: DEMO_BRANDS.reduce((sum, b) => sum + b.backlinks, 0),
  avgBacklinkDR: 52,
  liveDeals: 47,
  totalArticles: DEMO_BRANDS.reduce((sum, b) => sum + b.articles, 0),
  pendingArticles: 23,
}

// Article stats
const ARTICLE_STATS = {
  thisWeek: 34,
  lastWeek: 28,
  thisMonth: 127,
  lastMonth: 98,
  growthWeek: 21,
  growthMonth: 30,
}

// Weekly production data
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

// Ranking trends
const RANKING_TRENDS = [
  { date: 'Mon', improvements: 45, drops: 12 },
  { date: 'Tue', improvements: 52, drops: 18 },
  { date: 'Wed', improvements: 38, drops: 8 },
  { date: 'Thu', improvements: 61, drops: 15 },
  { date: 'Fri', improvements: 55, drops: 22 },
  { date: 'Sat', improvements: 28, drops: 7 },
  { date: 'Sun', improvements: 33, drops: 11 },
]

// Writer productivity
const WRITER_PRODUCTIVITY = [
  { writer: 'Sarah Chen', articles: 47 },
  { writer: 'Mike Johnson', articles: 42 },
  { writer: 'Emma Wilson', articles: 38 },
  { writer: 'James Lee', articles: 35 },
  { writer: 'Lisa Park', articles: 31 },
  { writer: 'David Kim', articles: 28 },
  { writer: 'Amy Zhang', articles: 24 },
  { writer: 'Tom Brown', articles: 19 },
]

// Article status breakdown
const STATUS_BREAKDOWN = [
  { status: 'SUBMITTED', count: 45 },
  { status: 'ACCEPTED', count: 67 },
  { status: 'SENT_TO_DEV', count: 23 },
  { status: 'PUBLISHED', count: 156 },
  { status: 'LIVE', count: 234 },
  { status: 'REJECTED', count: 12 },
]

const STATUS_COLORS: Record<string, string> = {
  SUBMITTED: '#3b82f6',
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

// Recent articles
const RECENT_ARTICLES = [
  { id: '1', title: '10 Best Project Management Tools for 2025', status: 'LIVE', writer: 'Sarah Chen', brand: 'TechNova', date: '2025-01-15' },
  { id: '2', title: 'Cloud Security Best Practices Guide', status: 'PUBLISHED', writer: 'Mike Johnson', brand: 'SecureVault', date: '2025-01-14' },
  { id: '3', title: 'How to Scale Your SaaS Business', status: 'ACCEPTED', writer: 'Emma Wilson', brand: 'GrowthLabs', date: '2025-01-14' },
  { id: '4', title: 'Data Analytics Trends to Watch', status: 'SUBMITTED', writer: 'James Lee', brand: 'AnalyticsPro', date: '2025-01-13' },
  { id: '5', title: 'DevOps Automation Guide', status: 'SENT_TO_DEV', writer: 'Lisa Park', brand: 'DevStack', date: '2025-01-13' },
]

// Technical SEO data
const TECHNICAL_SEO = {
  pageSpeed: {
    avgPerformance: 87,
    avgAccessibility: 94,
    avgBestPractices: 91,
    avgSeo: 96,
    avgLcp: 1.8,
    avgCls: 0.05,
    avgFcp: 1.2,
  },
  searchConsoleIssues: {
    byType: [{ type: 'Mobile Usability', count: 3 }],
    bySeverity: { error: 2, warning: 5, info: 8 },
    total: 15,
  },
}

// Backlink pipeline
const BACKLINK_PIPELINE = {
  prospectFunnel: {
    notContacted: 234,
    contacted: 156,
    responded: 67,
    negotiating: 23,
    dealLocked: 12,
    rejected: 45,
    noResponse: 89,
  },
  recentAcquisitions: [
    { id: '1', domain: 'techcrunch.com', dr: 92, price: 850, publishedOn: '2025-01-12', brand: 'TechNova' },
    { id: '2', domain: 'forbes.com', dr: 95, price: 1200, publishedOn: '2025-01-10', brand: 'DataFlow' },
    { id: '3', domain: 'entrepreneur.com', dr: 89, price: 650, publishedOn: '2025-01-08', brand: 'GrowthLabs' },
  ],
  monthlySpend: { total: 12450, count: 23 },
}

// Keyword performance
const KEYWORD_PERFORMANCE = {
  topRanking: [
    { keyword: 'best project management software', position: 1, traffic: 12400, brand: 'TechNova' },
    { keyword: 'cloud security tools 2025', position: 2, traffic: 8900, brand: 'SecureVault' },
    { keyword: 'data analytics platforms', position: 3, traffic: 7600, brand: 'AnalyticsPro' },
    { keyword: 'marketing automation software', position: 4, traffic: 6200, brand: 'MarketPulse' },
    { keyword: 'devops best practices', position: 5, traffic: 5800, brand: 'DevStack' },
  ],
  topRankingCount: 187,
}

// Email activity
const EMAIL_ACTIVITY = {
  unreadCount: 12,
  pendingFollowUps: 8,
  recentResponses: [
    { id: '1', subject: 'Re: Guest Post Collaboration', from: 'editor@techblog.com', domain: 'techblog.com', date: '2025-01-15' },
    { id: '2', subject: 'Re: Link Placement Inquiry', from: 'partnerships@startup.io', domain: 'startup.io', date: '2025-01-14' },
    { id: '3', subject: 'Re: Content Partnership', from: 'content@saasweekly.com', domain: 'saasweekly.com', date: '2025-01-13' },
    { id: '4', subject: 'Re: Backlink Opportunity', from: 'seo@growthhacker.com', domain: 'growthhacker.com', date: '2025-01-12' },
  ],
}

// Brand protection
const BRAND_PROTECTION = {
  activeScans: 10,
  suspectedImposters: 3,
  pendingReports: 2,
}

// Quick actions
const QUICK_ACTIONS = {
  expiringDeals: [
    { id: '1', domain: 'medium.com', expiresOn: '2025-01-20', brand: 'TechNova' },
    { id: '2', domain: 'dev.to', expiresOn: '2025-01-22', brand: 'DevStack' },
  ],
  followUpReminders: [
    { id: '1', subject: 'Follow up on guest post', followUpDate: '2025-01-16', domain: 'hackernoon.com' },
    { id: '2', subject: 'Check backlink status', followUpDate: '2025-01-17', domain: 'producthunt.com' },
  ],
}

export default function DemoPage() {
  const pieData = STATUS_BREAKDOWN.filter(s => s.count > 0)

  return (
    <div className="page-container">
      <div className="page-content">
        {/* Header */}
        <div className="mb-6">
          <h1 className="page-title">Executive Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Business overview and performance metrics
          </p>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <Link href="/demo/brands" className="stat-card hover:shadow-md transition-all group">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2.5 rounded-lg group-hover:bg-primary/20 transition-colors">
                <BuildingOfficeIcon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="stat-label">Brands</div>
                <div className="stat-value">{OVERVIEW.totalBrands}</div>
              </div>
            </div>
          </Link>

          <Link href="/demo/app-rankings" className="stat-card hover:shadow-md transition-all group">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-2.5 rounded-lg group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors">
                <DevicePhoneMobileIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="stat-label">Apps</div>
                <div className="stat-value">{OVERVIEW.totalApps}</div>
              </div>
            </div>
          </Link>

          <Link href="/demo/app-rankings" className="stat-card hover:shadow-md transition-all group">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 dark:bg-purple-900/30 p-2.5 rounded-lg group-hover:bg-purple-200 dark:group-hover:bg-purple-900/50 transition-colors">
                <ChartBarIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <div className="stat-label">Ranked KWs</div>
                <div className="stat-value">{OVERVIEW.rankedKeywords.toLocaleString()}</div>
              </div>
            </div>
          </Link>

          <Link href="/demo/articles" className="stat-card hover:shadow-md transition-all group">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 dark:bg-green-900/30 p-2.5 rounded-lg group-hover:bg-green-200 dark:group-hover:bg-green-900/50 transition-colors">
                <DocumentTextIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="stat-label">Articles</div>
                <div className="stat-value">{OVERVIEW.totalArticles.toLocaleString()}</div>
              </div>
            </div>
          </Link>

          <Link href="/demo/backlinks" className="stat-card hover:shadow-md transition-all group">
            <div className="flex items-center gap-3">
              <div className="bg-amber-100 dark:bg-amber-900/30 p-2.5 rounded-lg group-hover:bg-amber-200 dark:group-hover:bg-amber-900/50 transition-colors">
                <LinkIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <div className="stat-label">Backlinks</div>
                <div className="stat-value">{OVERVIEW.totalBacklinks.toLocaleString()}</div>
                <div className="text-[10px] text-muted-foreground">Avg DR {OVERVIEW.avgBacklinkDR}</div>
              </div>
            </div>
          </Link>

          <div className="stat-card border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 dark:bg-orange-900/50 p-2.5 rounded-lg">
                <ClockIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <div className="stat-label">Pending</div>
                <div className="stat-value text-orange-600 dark:text-orange-400">{OVERVIEW.pendingArticles}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Article Performance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="card p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">This Week</p>
                <p className="text-2xl font-bold mt-1">{ARTICLE_STATS.thisWeek}</p>
                <p className="text-xs text-muted-foreground">articles created</p>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                <ArrowUpIcon className="h-3 w-3" />
                {ARTICLE_STATS.growthWeek}%
              </div>
            </div>
          </div>

          <div className="card p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">This Month</p>
                <p className="text-2xl font-bold mt-1">{ARTICLE_STATS.thisMonth}</p>
                <p className="text-xs text-muted-foreground">articles created</p>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                <ArrowUpIcon className="h-3 w-3" />
                {ARTICLE_STATS.growthMonth}%
              </div>
            </div>
          </div>

          <div className="card p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Active Writers</p>
                <p className="text-2xl font-bold mt-1">{WRITER_PRODUCTIVITY.length}</p>
                <p className="text-xs text-muted-foreground">last 30 days</p>
              </div>
              <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                <UserGroupIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </div>

          <div className="card p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Backlink Deals</p>
                <p className="text-2xl font-bold mt-1">{OVERVIEW.liveDeals}</p>
                <p className="text-xs text-muted-foreground">live deals tracked</p>
              </div>
              <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg">
                <LinkIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Weekly Article Production */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold mb-4">Article Production (8 Weeks)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_PRODUCTION}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <YAxis tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="count" name="Articles" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Ranking Trends */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold mb-4">Ranking Changes (7 Days)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={RANKING_TRENDS}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <YAxis tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area type="monotone" dataKey="improvements" name="Gains" stackId="1" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="drops" name="Drops" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Writer Productivity */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold mb-4">Writer Productivity (30 Days)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WRITER_PRODUCTIVITY} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis type="number" tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <YAxis
                    dataKey="writer"
                    type="category"
                    tick={{ fontSize: 10 }}
                    width={80}
                    className="text-muted-foreground"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="articles" name="Articles" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Article Status */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold mb-4">Article Pipeline</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="count"
                    nameKey="status"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.status] || '#64748b'} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [value, STATUS_LABELS[name as string] || name]}
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Status legend */}
            <div className="flex flex-wrap gap-2 mt-2 justify-center">
              {pieData.map((entry) => (
                <div key={entry.status} className="flex items-center gap-1.5 text-xs">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: STATUS_COLORS[entry.status] }}
                  />
                  <span className="text-muted-foreground">{STATUS_LABELS[entry.status]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold mb-4">Recent Articles</h3>
            <div className="space-y-3 max-h-72 overflow-y-auto scrollbar-thin">
              {RECENT_ARTICLES.map((article) => (
                <div key={article.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: STATUS_COLORS[article.status] }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{article.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {article.brand} &bull; {article.writer}
                    </p>
                  </div>
                  <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                    {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Brand Health Table */}
        <div className="card mt-6 overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <h3 className="text-sm font-semibold">Brand Overview</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Brand</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Apps</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Articles</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Backlinks</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground">Health</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {DEMO_BRANDS.map((brand) => {
                  const healthScore = Math.min(100, Math.floor((brand.articles * 0.3) + (brand.backlinks * 0.05) + (brand.apps * 5)))
                  return (
                    <tr key={brand.name} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <img
                            src={`https://www.google.com/s2/favicons?domain=${brand.domain}&sz=16`}
                            alt=""
                            className="w-4 h-4 rounded"
                          />
                          <span className="text-sm font-medium">{brand.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-center">{brand.apps}</td>
                      <td className="px-4 py-3 text-sm text-center">{brand.articles}</td>
                      <td className="px-4 py-3 text-sm text-center">{brand.backlinks}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                healthScore >= 70 ? 'bg-green-500' :
                                healthScore >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${healthScore}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-8">{healthScore}</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Technical SEO Health + Backlink Pipeline Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Technical SEO Health */}
          <Link href="/demo/pagespeed" className="card p-4 hover:shadow-md transition-all">
            <div className="flex items-center gap-2 mb-4">
              <BoltIcon className="h-5 w-5 text-yellow-500" />
              <h3 className="text-sm font-semibold">Technical SEO Health</h3>
            </div>

            {/* PageSpeed Scores */}
            <div className="grid grid-cols-4 gap-3 mb-4">
              <div className="text-center">
                <div className={`text-xl font-bold ${
                  TECHNICAL_SEO.pageSpeed.avgPerformance >= 90 ? 'text-green-500' :
                  TECHNICAL_SEO.pageSpeed.avgPerformance >= 50 ? 'text-yellow-500' : 'text-red-500'
                }`}>
                  {TECHNICAL_SEO.pageSpeed.avgPerformance}
                </div>
                <div className="text-[10px] text-muted-foreground">Performance</div>
              </div>
              <div className="text-center">
                <div className={`text-xl font-bold ${
                  TECHNICAL_SEO.pageSpeed.avgAccessibility >= 90 ? 'text-green-500' :
                  TECHNICAL_SEO.pageSpeed.avgAccessibility >= 50 ? 'text-yellow-500' : 'text-red-500'
                }`}>
                  {TECHNICAL_SEO.pageSpeed.avgAccessibility}
                </div>
                <div className="text-[10px] text-muted-foreground">Accessibility</div>
              </div>
              <div className="text-center">
                <div className={`text-xl font-bold ${
                  TECHNICAL_SEO.pageSpeed.avgBestPractices >= 90 ? 'text-green-500' :
                  TECHNICAL_SEO.pageSpeed.avgBestPractices >= 50 ? 'text-yellow-500' : 'text-red-500'
                }`}>
                  {TECHNICAL_SEO.pageSpeed.avgBestPractices}
                </div>
                <div className="text-[10px] text-muted-foreground">Best Practices</div>
              </div>
              <div className="text-center">
                <div className={`text-xl font-bold ${
                  TECHNICAL_SEO.pageSpeed.avgSeo >= 90 ? 'text-green-500' :
                  TECHNICAL_SEO.pageSpeed.avgSeo >= 50 ? 'text-yellow-500' : 'text-red-500'
                }`}>
                  {TECHNICAL_SEO.pageSpeed.avgSeo}
                </div>
                <div className="text-[10px] text-muted-foreground">SEO</div>
              </div>
            </div>

            {/* Core Web Vitals */}
            <div className="flex items-center gap-4 text-xs border-t border-border pt-3">
              <div>
                <span className="text-muted-foreground">LCP:</span>{' '}
                <span className={TECHNICAL_SEO.pageSpeed.avgLcp <= 2.5 ? 'text-green-500' : TECHNICAL_SEO.pageSpeed.avgLcp <= 4 ? 'text-yellow-500' : 'text-red-500'}>
                  {TECHNICAL_SEO.pageSpeed.avgLcp}s
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">FCP:</span>{' '}
                <span className={TECHNICAL_SEO.pageSpeed.avgFcp <= 1.8 ? 'text-green-500' : TECHNICAL_SEO.pageSpeed.avgFcp <= 3 ? 'text-yellow-500' : 'text-red-500'}>
                  {TECHNICAL_SEO.pageSpeed.avgFcp}s
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">CLS:</span>{' '}
                <span className={TECHNICAL_SEO.pageSpeed.avgCls <= 0.1 ? 'text-green-500' : TECHNICAL_SEO.pageSpeed.avgCls <= 0.25 ? 'text-yellow-500' : 'text-red-500'}>
                  {TECHNICAL_SEO.pageSpeed.avgCls}
                </span>
              </div>
            </div>

            {/* Search Console Issues Summary */}
            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-border">
              <ExclamationTriangleIcon className="h-4 w-4 text-amber-500" />
              <span className="text-xs">
                <span className="font-medium">{TECHNICAL_SEO.searchConsoleIssues.total}</span> Search Console issues
                <span className="text-red-500 ml-2">({TECHNICAL_SEO.searchConsoleIssues.bySeverity.error} errors)</span>
              </span>
            </div>
          </Link>

          {/* Backlink Pipeline */}
          <Link href="/demo/backlinks" className="card p-4 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <LinkIcon className="h-5 w-5 text-blue-500" />
                <h3 className="text-sm font-semibold">Backlink Pipeline</h3>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-600">${BACKLINK_PIPELINE.monthlySpend.total.toLocaleString()}</div>
                <div className="text-[10px] text-muted-foreground">spent this month</div>
              </div>
            </div>

            {/* Prospect Funnel */}
            <div className="grid grid-cols-5 gap-2 mb-4">
              <div className="text-center p-2 bg-slate-100 dark:bg-slate-800 rounded">
                <div className="text-lg font-semibold">{BACKLINK_PIPELINE.prospectFunnel.notContacted}</div>
                <div className="text-[9px] text-muted-foreground">New</div>
              </div>
              <div className="text-center p-2 bg-blue-100 dark:bg-blue-900/30 rounded">
                <div className="text-lg font-semibold text-blue-600">{BACKLINK_PIPELINE.prospectFunnel.contacted}</div>
                <div className="text-[9px] text-muted-foreground">Contacted</div>
              </div>
              <div className="text-center p-2 bg-purple-100 dark:bg-purple-900/30 rounded">
                <div className="text-lg font-semibold text-purple-600">{BACKLINK_PIPELINE.prospectFunnel.responded}</div>
                <div className="text-[9px] text-muted-foreground">Responded</div>
              </div>
              <div className="text-center p-2 bg-amber-100 dark:bg-amber-900/30 rounded">
                <div className="text-lg font-semibold text-amber-600">{BACKLINK_PIPELINE.prospectFunnel.negotiating}</div>
                <div className="text-[9px] text-muted-foreground">Negotiating</div>
              </div>
              <div className="text-center p-2 bg-green-100 dark:bg-green-900/30 rounded">
                <div className="text-lg font-semibold text-green-600">{BACKLINK_PIPELINE.prospectFunnel.dealLocked}</div>
                <div className="text-[9px] text-muted-foreground">Locked</div>
              </div>
            </div>

            {/* Recent Acquisitions */}
            <div className="border-t border-border pt-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-2">Recent Acquisitions</div>
              <div className="space-y-1.5">
                {BACKLINK_PIPELINE.recentAcquisitions.map((deal) => (
                  <div key={deal.id} className="flex items-center justify-between text-xs">
                    <span className="truncate flex-1">{deal.domain}</span>
                    <span className="px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded text-[10px] font-medium ml-2">
                      DR {deal.dr}
                    </span>
                    <span className="text-muted-foreground ml-2">${deal.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </Link>
        </div>

        {/* Keyword Performance + Email Activity Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Keyword Performance */}
          <Link href="/demo/keywords" className="card p-4 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MagnifyingGlassIcon className="h-5 w-5 text-purple-500" />
                <h3 className="text-sm font-semibold">Keyword Performance</h3>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900/30 rounded text-xs font-medium text-green-700 dark:text-green-400">
                <CheckCircleIcon className="h-3.5 w-3.5" />
                {KEYWORD_PERFORMANCE.topRankingCount} in Top 10
              </div>
            </div>

            <div className="space-y-2">
              {KEYWORD_PERFORMANCE.topRanking.map((kw) => (
                <div key={`${kw.keyword}-${kw.brand}`} className="flex items-center justify-between text-xs">
                  <span className="truncate flex-1 font-medium">{kw.keyword}</span>
                  <div className="flex items-center gap-3 ml-2">
                    <span className="text-muted-foreground">{kw.brand}</span>
                    <span className={`px-1.5 py-0.5 rounded font-medium ${
                      kw.position <= 3 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      kw.position <= 5 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                      'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}>
                      #{kw.position}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Link>

          {/* Email/Outreach Activity */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <EnvelopeIcon className="h-5 w-5 text-indigo-500" />
                <h3 className="text-sm font-semibold">Email Activity</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-medium">
                  {EMAIL_ACTIVITY.unreadCount} unread
                </span>
                <span className="px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-medium">
                  {EMAIL_ACTIVITY.pendingFollowUps} follow-ups
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wide">Recent Responses</div>
              {EMAIL_ACTIVITY.recentResponses.map((email) => (
                <div key={email.id} className="flex items-center justify-between text-xs">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{email.subject}</div>
                    <div className="text-muted-foreground truncate">
                      {email.from} &bull; {email.domain}
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground ml-2 whitespace-nowrap">
                    {new Date(email.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Brand Protection + Quick Actions Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Brand Protection */}
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-4">
              <ShieldExclamationIcon className="h-5 w-5 text-rose-500" />
              <h3 className="text-sm font-semibold">Brand Protection</h3>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{BRAND_PROTECTION.activeScans}</div>
                <div className="text-[10px] text-muted-foreground">Active Scans</div>
              </div>
              <div className="text-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                <div className="text-2xl font-bold text-amber-600">{BRAND_PROTECTION.suspectedImposters}</div>
                <div className="text-[10px] text-muted-foreground">Suspected</div>
              </div>
              <div className="text-center p-3 bg-rose-50 dark:bg-rose-900/20 rounded-lg">
                <div className="text-2xl font-bold text-rose-600">{BRAND_PROTECTION.pendingReports}</div>
                <div className="text-[10px] text-muted-foreground">Pending Reports</div>
              </div>
            </div>

            <div className="mt-3 p-2 bg-amber-50 dark:bg-amber-900/20 rounded text-xs text-amber-700 dark:text-amber-400 flex items-center gap-2">
              <ExclamationTriangleIcon className="h-4 w-4" />
              Action required: Review suspected imposters
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-4">
              <CalendarDaysIcon className="h-5 w-5 text-cyan-500" />
              <h3 className="text-sm font-semibold">Quick Actions</h3>
            </div>

            <div className="space-y-3">
              {/* Expiring Deals */}
              <div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1.5 flex items-center gap-1">
                  <XCircleIcon className="h-3 w-3 text-red-500" />
                  Expiring Backlinks
                </div>
                <div className="space-y-1">
                  {QUICK_ACTIONS.expiringDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className="flex items-center justify-between text-xs p-2 rounded hover:bg-muted/50 transition-colors"
                    >
                      <span className="truncate">{deal.domain}</span>
                      <span className="text-red-500 font-medium ml-2">
                        {new Date(deal.expiresOn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Follow-up Reminders */}
              <div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1.5 flex items-center gap-1">
                  <ClockIcon className="h-3 w-3 text-amber-500" />
                  Follow-up Reminders
                </div>
                <div className="space-y-1">
                  {QUICK_ACTIONS.followUpReminders.map((reminder) => (
                    <div
                      key={reminder.id}
                      className="flex items-center justify-between text-xs p-2 rounded hover:bg-muted/50 transition-colors"
                    >
                      <span className="truncate">{reminder.domain || reminder.subject}</span>
                      <span className="text-amber-500 font-medium ml-2">
                        {reminder.followUpDate ? new Date(reminder.followUpDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '-'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

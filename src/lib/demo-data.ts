// Shared demo data for all demo pages

export const DEMO_BRANDS = [
  { id: '1', name: 'TechNova', domain: 'technova.io', description: 'Enterprise project management platform', apps: 4, keywords: 287, articles: 156, backlinks: 892 },
  { id: '2', name: 'CloudPeak', domain: 'cloudpeak.com', description: 'Cloud infrastructure solutions', apps: 3, keywords: 198, articles: 89, backlinks: 534 },
  { id: '3', name: 'DataFlow', domain: 'dataflow.dev', description: 'Real-time data pipeline platform', apps: 5, keywords: 342, articles: 203, backlinks: 1247 },
  { id: '4', name: 'SecureVault', domain: 'securevault.io', description: 'Enterprise security & compliance', apps: 2, keywords: 156, articles: 78, backlinks: 423 },
  { id: '5', name: 'GrowthLabs', domain: 'growthlabs.co', description: 'Growth marketing automation', apps: 3, keywords: 234, articles: 134, backlinks: 678 },
  { id: '6', name: 'MarketPulse', domain: 'marketpulse.ai', description: 'AI-powered market intelligence', apps: 2, keywords: 178, articles: 92, backlinks: 389 },
  { id: '7', name: 'DevStack', domain: 'devstack.tools', description: 'Developer productivity suite', apps: 6, keywords: 412, articles: 187, backlinks: 956 },
  { id: '8', name: 'SalesForge', domain: 'salesforge.io', description: 'Sales enablement platform', apps: 3, keywords: 267, articles: 145, backlinks: 723 },
  { id: '9', name: 'AnalyticsPro', domain: 'analyticspro.com', description: 'Business analytics dashboard', apps: 4, keywords: 298, articles: 167, backlinks: 834 },
  { id: '10', name: 'AutomateHub', domain: 'automatehub.io', description: 'Workflow automation platform', apps: 2, keywords: 189, articles: 98, backlinks: 456 },
]

export const DEMO_APPS = [
  { id: '1', name: 'TechNova Pro', brandId: '1', brand: 'TechNova', platform: 'iOS', icon: '📱', keywords: 89, avgPosition: 4.2 },
  { id: '2', name: 'TechNova Enterprise', brandId: '1', brand: 'TechNova', platform: 'Android', icon: '📱', keywords: 76, avgPosition: 5.8 },
  { id: '3', name: 'TechNova Web', brandId: '1', brand: 'TechNova', platform: 'Web', icon: '🌐', keywords: 67, avgPosition: 3.1 },
  { id: '4', name: 'TechNova Lite', brandId: '1', brand: 'TechNova', platform: 'iOS', icon: '📱', keywords: 55, avgPosition: 8.4 },
  { id: '5', name: 'CloudPeak Dashboard', brandId: '2', brand: 'CloudPeak', platform: 'Web', icon: '🌐', keywords: 98, avgPosition: 2.9 },
  { id: '6', name: 'CloudPeak Mobile', brandId: '2', brand: 'CloudPeak', platform: 'iOS', icon: '📱', keywords: 54, avgPosition: 6.2 },
  { id: '7', name: 'CloudPeak CLI', brandId: '2', brand: 'CloudPeak', platform: 'Desktop', icon: '💻', keywords: 46, avgPosition: 4.7 },
  { id: '8', name: 'DataFlow Studio', brandId: '3', brand: 'DataFlow', platform: 'Web', icon: '🌐', keywords: 124, avgPosition: 2.1 },
  { id: '9', name: 'DataFlow Connect', brandId: '3', brand: 'DataFlow', platform: 'iOS', icon: '📱', keywords: 87, avgPosition: 3.8 },
  { id: '10', name: 'DataFlow Agent', brandId: '3', brand: 'DataFlow', platform: 'Desktop', icon: '💻', keywords: 65, avgPosition: 5.2 },
  { id: '11', name: 'DataFlow API', brandId: '3', brand: 'DataFlow', platform: 'Web', icon: '🌐', keywords: 42, avgPosition: 1.8 },
  { id: '12', name: 'DataFlow Sync', brandId: '3', brand: 'DataFlow', platform: 'Android', icon: '📱', keywords: 24, avgPosition: 7.1 },
  { id: '13', name: 'SecureVault App', brandId: '4', brand: 'SecureVault', platform: 'iOS', icon: '📱', keywords: 89, avgPosition: 3.4 },
  { id: '14', name: 'SecureVault Web', brandId: '4', brand: 'SecureVault', platform: 'Web', icon: '🌐', keywords: 67, avgPosition: 2.8 },
  { id: '15', name: 'GrowthLabs Suite', brandId: '5', brand: 'GrowthLabs', platform: 'Web', icon: '🌐', keywords: 112, avgPosition: 2.3 },
  { id: '16', name: 'GrowthLabs Mobile', brandId: '5', brand: 'GrowthLabs', platform: 'iOS', icon: '📱', keywords: 78, avgPosition: 4.1 },
  { id: '17', name: 'GrowthLabs Analytics', brandId: '5', brand: 'GrowthLabs', platform: 'Web', icon: '🌐', keywords: 44, avgPosition: 5.6 },
  { id: '18', name: 'MarketPulse AI', brandId: '6', brand: 'MarketPulse', platform: 'Web', icon: '🌐', keywords: 98, avgPosition: 2.7 },
  { id: '19', name: 'MarketPulse Insights', brandId: '6', brand: 'MarketPulse', platform: 'iOS', icon: '📱', keywords: 80, avgPosition: 4.9 },
  { id: '20', name: 'DevStack IDE', brandId: '7', brand: 'DevStack', platform: 'Desktop', icon: '💻', keywords: 134, avgPosition: 1.9 },
  { id: '21', name: 'DevStack Cloud', brandId: '7', brand: 'DevStack', platform: 'Web', icon: '🌐', keywords: 98, avgPosition: 2.4 },
  { id: '22', name: 'DevStack Mobile', brandId: '7', brand: 'DevStack', platform: 'iOS', icon: '📱', keywords: 67, avgPosition: 5.3 },
  { id: '23', name: 'DevStack CLI', brandId: '7', brand: 'DevStack', platform: 'Desktop', icon: '💻', keywords: 56, avgPosition: 3.1 },
  { id: '24', name: 'DevStack Sync', brandId: '7', brand: 'DevStack', platform: 'Android', icon: '📱', keywords: 34, avgPosition: 6.8 },
  { id: '25', name: 'DevStack Extensions', brandId: '7', brand: 'DevStack', platform: 'Web', icon: '🌐', keywords: 23, avgPosition: 4.2 },
  { id: '26', name: 'SalesForge CRM', brandId: '8', brand: 'SalesForge', platform: 'Web', icon: '🌐', keywords: 145, avgPosition: 2.1 },
  { id: '27', name: 'SalesForge Mobile', brandId: '8', brand: 'SalesForge', platform: 'iOS', icon: '📱', keywords: 78, avgPosition: 3.9 },
  { id: '28', name: 'SalesForge Dialer', brandId: '8', brand: 'SalesForge', platform: 'Desktop', icon: '💻', keywords: 44, avgPosition: 5.7 },
  { id: '29', name: 'AnalyticsPro Dashboard', brandId: '9', brand: 'AnalyticsPro', platform: 'Web', icon: '🌐', keywords: 156, avgPosition: 1.8 },
  { id: '30', name: 'AnalyticsPro Mobile', brandId: '9', brand: 'AnalyticsPro', platform: 'iOS', icon: '📱', keywords: 89, avgPosition: 3.2 },
  { id: '31', name: 'AnalyticsPro Reports', brandId: '9', brand: 'AnalyticsPro', platform: 'Web', icon: '🌐', keywords: 34, avgPosition: 4.5 },
  { id: '32', name: 'AnalyticsPro API', brandId: '9', brand: 'AnalyticsPro', platform: 'Web', icon: '🌐', keywords: 19, avgPosition: 2.9 },
  { id: '33', name: 'AutomateHub Flow', brandId: '10', brand: 'AutomateHub', platform: 'Web', icon: '🌐', keywords: 112, avgPosition: 2.6 },
  { id: '34', name: 'AutomateHub Mobile', brandId: '10', brand: 'AutomateHub', platform: 'iOS', icon: '📱', keywords: 77, avgPosition: 4.8 },
]

export const DEMO_KEYWORDS = [
  { id: '1', keyword: 'best project management software', brand: 'TechNova', app: 'TechNova Pro', position: 1, previousPosition: 3, volume: 74000, difficulty: 78, url: 'technova.io/features' },
  { id: '2', keyword: 'cloud security tools 2025', brand: 'SecureVault', app: 'SecureVault Web', position: 2, previousPosition: 5, volume: 12100, difficulty: 65, url: 'securevault.io/tools' },
  { id: '3', keyword: 'data analytics platforms', brand: 'AnalyticsPro', app: 'AnalyticsPro Dashboard', position: 3, previousPosition: 2, volume: 27100, difficulty: 72, url: 'analyticspro.com/platform' },
  { id: '4', keyword: 'marketing automation software', brand: 'MarketPulse', app: 'MarketPulse AI', position: 4, previousPosition: 7, volume: 33100, difficulty: 81, url: 'marketpulse.ai/automation' },
  { id: '5', keyword: 'devops best practices', brand: 'DevStack', app: 'DevStack Cloud', position: 5, previousPosition: 4, volume: 18100, difficulty: 58, url: 'devstack.tools/devops' },
  { id: '6', keyword: 'workflow automation tools', brand: 'AutomateHub', app: 'AutomateHub Flow', position: 6, previousPosition: 9, volume: 22200, difficulty: 63, url: 'automatehub.io/workflows' },
  { id: '7', keyword: 'sales crm software', brand: 'SalesForge', app: 'SalesForge CRM', position: 7, previousPosition: 6, volume: 49500, difficulty: 85, url: 'salesforge.io/crm' },
  { id: '8', keyword: 'cloud infrastructure management', brand: 'CloudPeak', app: 'CloudPeak Dashboard', position: 8, previousPosition: 12, volume: 8100, difficulty: 67, url: 'cloudpeak.com/manage' },
  { id: '9', keyword: 'real-time data processing', brand: 'DataFlow', app: 'DataFlow Studio', position: 9, previousPosition: 8, volume: 6600, difficulty: 71, url: 'dataflow.dev/realtime' },
  { id: '10', keyword: 'growth hacking strategies', brand: 'GrowthLabs', app: 'GrowthLabs Suite', position: 10, previousPosition: 15, volume: 14800, difficulty: 54, url: 'growthlabs.co/strategies' },
  { id: '11', keyword: 'enterprise project management', brand: 'TechNova', app: 'TechNova Enterprise', position: 2, previousPosition: 4, volume: 9900, difficulty: 69, url: 'technova.io/enterprise' },
  { id: '12', keyword: 'developer productivity tools', brand: 'DevStack', app: 'DevStack IDE', position: 1, previousPosition: 1, volume: 8100, difficulty: 52, url: 'devstack.tools/productivity' },
  { id: '13', keyword: 'business intelligence dashboard', brand: 'AnalyticsPro', app: 'AnalyticsPro Dashboard', position: 4, previousPosition: 6, volume: 12100, difficulty: 74, url: 'analyticspro.com/bi' },
  { id: '14', keyword: 'cloud deployment automation', brand: 'CloudPeak', app: 'CloudPeak CLI', position: 3, previousPosition: 5, volume: 4400, difficulty: 61, url: 'cloudpeak.com/deploy' },
  { id: '15', keyword: 'marketing analytics platform', brand: 'MarketPulse', app: 'MarketPulse Insights', position: 5, previousPosition: 8, volume: 6600, difficulty: 68, url: 'marketpulse.ai/analytics' },
  { id: '16', keyword: 'password manager enterprise', brand: 'SecureVault', app: 'SecureVault App', position: 6, previousPosition: 4, volume: 9900, difficulty: 76, url: 'securevault.io/password' },
  { id: '17', keyword: 'sales enablement platform', brand: 'SalesForge', app: 'SalesForge CRM', position: 2, previousPosition: 3, volume: 5400, difficulty: 59, url: 'salesforge.io/enablement' },
  { id: '18', keyword: 'etl pipeline tools', brand: 'DataFlow', app: 'DataFlow Connect', position: 1, previousPosition: 2, volume: 3600, difficulty: 64, url: 'dataflow.dev/etl' },
  { id: '19', keyword: 'growth marketing automation', brand: 'GrowthLabs', app: 'GrowthLabs Analytics', position: 3, previousPosition: 5, volume: 4400, difficulty: 57, url: 'growthlabs.co/automation' },
  { id: '20', keyword: 'no-code automation', brand: 'AutomateHub', app: 'AutomateHub Flow', position: 4, previousPosition: 7, volume: 27100, difficulty: 49, url: 'automatehub.io/no-code' },
]

export const DEMO_ARTICLES = [
  { id: '1', title: '10 Best Project Management Tools for 2025', brand: 'TechNova', writer: 'Sarah Chen', writerId: '3', status: 'LIVE', publishedUrl: 'techcrunch.com/pm-tools', createdAt: '2025-01-15', dr: 92 },
  { id: '2', title: 'Cloud Security Best Practices Guide', brand: 'SecureVault', writer: 'Mike Johnson', writerId: '4', status: 'PUBLISHED', publishedUrl: 'forbes.com/cloud-security', createdAt: '2025-01-14', dr: 95 },
  { id: '3', title: 'How to Scale Your SaaS Business', brand: 'GrowthLabs', writer: 'Emma Wilson', writerId: '5', status: 'ACCEPTED', publishedUrl: null, createdAt: '2025-01-14', dr: null },
  { id: '4', title: 'Data Analytics Trends to Watch', brand: 'AnalyticsPro', writer: 'James Lee', writerId: '6', status: 'SUBMITTED', publishedUrl: null, createdAt: '2025-01-13', dr: null },
  { id: '5', title: 'DevOps Automation Guide', brand: 'DevStack', writer: 'Lisa Park', writerId: '7', status: 'SENT_TO_DEV', publishedUrl: null, createdAt: '2025-01-13', dr: null },
  { id: '6', title: 'Marketing Automation Strategies', brand: 'MarketPulse', writer: 'David Kim', writerId: '8', status: 'LIVE', publishedUrl: 'entrepreneur.com/marketing', createdAt: '2025-01-12', dr: 89 },
  { id: '7', title: 'CRM Implementation Best Practices', brand: 'SalesForge', writer: 'Amy Zhang', writerId: '9', status: 'LIVE', publishedUrl: 'medium.com/crm-guide', createdAt: '2025-01-11', dr: 84 },
  { id: '8', title: 'Building Data Pipelines at Scale', brand: 'DataFlow', writer: 'Tom Brown', writerId: '10', status: 'PUBLISHED', publishedUrl: 'dev.to/data-pipelines', createdAt: '2025-01-10', dr: 72 },
  { id: '9', title: 'Cloud Infrastructure Planning', brand: 'CloudPeak', writer: 'Sarah Chen', writerId: '3', status: 'LIVE', publishedUrl: 'hackernoon.com/cloud-infra', createdAt: '2025-01-09', dr: 78 },
  { id: '10', title: 'Workflow Automation Tips', brand: 'AutomateHub', writer: 'Mike Johnson', writerId: '4', status: 'ACCEPTED', publishedUrl: null, createdAt: '2025-01-08', dr: null },
  { id: '11', title: 'Enterprise Security Compliance', brand: 'SecureVault', writer: 'Emma Wilson', writerId: '5', status: 'LIVE', publishedUrl: 'zdnet.com/security', createdAt: '2025-01-07', dr: 91 },
  { id: '12', title: 'Growth Hacking for Startups', brand: 'GrowthLabs', writer: 'James Lee', writerId: '6', status: 'SUBMITTED', publishedUrl: null, createdAt: '2025-01-06', dr: null },
  { id: '13', title: 'Project Management Trends 2025', brand: 'TechNova', writer: 'Lisa Park', writerId: '7', status: 'LIVE', publishedUrl: 'producthunt.com/pm-trends', createdAt: '2025-01-05', dr: 76 },
  { id: '14', title: 'Business Analytics Implementation', brand: 'AnalyticsPro', writer: 'David Kim', writerId: '8', status: 'PUBLISHED', publishedUrl: 'businessinsider.com/analytics', createdAt: '2025-01-04', dr: 94 },
  { id: '15', title: 'Developer Tools Comparison', brand: 'DevStack', writer: 'Amy Zhang', writerId: '9', status: 'LIVE', publishedUrl: 'sitepoint.com/dev-tools', createdAt: '2025-01-03', dr: 71 },
]

export const DEMO_BACKLINKS = [
  { id: '1', domain: 'techcrunch.com', targetUrl: 'technova.io/features', brand: 'TechNova', dr: 92, status: 'LIVE', price: 850, publishedOn: '2025-01-12' },
  { id: '2', domain: 'forbes.com', targetUrl: 'dataflow.dev/platform', brand: 'DataFlow', dr: 95, status: 'LIVE', price: 1200, publishedOn: '2025-01-10' },
  { id: '3', domain: 'entrepreneur.com', targetUrl: 'growthlabs.co/guide', brand: 'GrowthLabs', dr: 89, status: 'LIVE', price: 650, publishedOn: '2025-01-08' },
  { id: '4', domain: 'medium.com', targetUrl: 'salesforge.io/crm', brand: 'SalesForge', dr: 84, status: 'LIVE', price: 0, publishedOn: '2025-01-07' },
  { id: '5', domain: 'hackernoon.com', targetUrl: 'cloudpeak.com/cloud', brand: 'CloudPeak', dr: 78, status: 'LIVE', price: 350, publishedOn: '2025-01-06' },
  { id: '6', domain: 'dev.to', targetUrl: 'devstack.tools/ide', brand: 'DevStack', dr: 72, status: 'LIVE', price: 0, publishedOn: '2025-01-05' },
  { id: '7', domain: 'zdnet.com', targetUrl: 'securevault.io/security', brand: 'SecureVault', dr: 91, status: 'LIVE', price: 750, publishedOn: '2025-01-04' },
  { id: '8', domain: 'businessinsider.com', targetUrl: 'analyticspro.com/bi', brand: 'AnalyticsPro', dr: 94, status: 'LIVE', price: 1100, publishedOn: '2025-01-03' },
  { id: '9', domain: 'producthunt.com', targetUrl: 'automatehub.io/flow', brand: 'AutomateHub', dr: 76, status: 'LIVE', price: 0, publishedOn: '2025-01-02' },
  { id: '10', domain: 'sitepoint.com', targetUrl: 'marketpulse.ai/ai', brand: 'MarketPulse', dr: 71, status: 'PENDING', price: 400, publishedOn: null },
  { id: '11', domain: 'smashingmagazine.com', targetUrl: 'technova.io/ux', brand: 'TechNova', dr: 86, status: 'LIVE', price: 500, publishedOn: '2024-12-28' },
  { id: '12', domain: 'wired.com', targetUrl: 'dataflow.dev/ai', brand: 'DataFlow', dr: 93, status: 'PENDING', price: 1500, publishedOn: null },
  { id: '13', domain: 'theverge.com', targetUrl: 'devstack.tools/cloud', brand: 'DevStack', dr: 92, status: 'LIVE', price: 950, publishedOn: '2024-12-25' },
  { id: '14', domain: 'arstechnica.com', targetUrl: 'cloudpeak.com/infra', brand: 'CloudPeak', dr: 88, status: 'LIVE', price: 600, publishedOn: '2024-12-22' },
  { id: '15', domain: 'venturebeat.com', targetUrl: 'growthlabs.co/growth', brand: 'GrowthLabs', dr: 87, status: 'LIVE', price: 700, publishedOn: '2024-12-20' },
]

export const DEMO_PAGESPEED = [
  { id: '1', url: 'technova.io', brand: 'TechNova', performance: 92, accessibility: 98, bestPractices: 95, seo: 100, lcp: 1.2, fcp: 0.8, cls: 0.02 },
  { id: '2', url: 'cloudpeak.com', brand: 'CloudPeak', performance: 87, accessibility: 94, bestPractices: 91, seo: 97, lcp: 1.8, fcp: 1.1, cls: 0.05 },
  { id: '3', url: 'dataflow.dev', brand: 'DataFlow', performance: 95, accessibility: 96, bestPractices: 98, seo: 100, lcp: 0.9, fcp: 0.6, cls: 0.01 },
  { id: '4', url: 'securevault.io', brand: 'SecureVault', performance: 89, accessibility: 100, bestPractices: 95, seo: 98, lcp: 1.5, fcp: 0.9, cls: 0.03 },
  { id: '5', url: 'growthlabs.co', brand: 'GrowthLabs', performance: 78, accessibility: 92, bestPractices: 87, seo: 94, lcp: 2.4, fcp: 1.6, cls: 0.08 },
  { id: '6', url: 'marketpulse.ai', brand: 'MarketPulse', performance: 84, accessibility: 95, bestPractices: 92, seo: 96, lcp: 1.9, fcp: 1.2, cls: 0.04 },
  { id: '7', url: 'devstack.tools', brand: 'DevStack', performance: 96, accessibility: 97, bestPractices: 100, seo: 100, lcp: 0.7, fcp: 0.5, cls: 0.00 },
  { id: '8', url: 'salesforge.io', brand: 'SalesForge', performance: 81, accessibility: 91, bestPractices: 88, seo: 95, lcp: 2.1, fcp: 1.4, cls: 0.06 },
  { id: '9', url: 'analyticspro.com', brand: 'AnalyticsPro', performance: 90, accessibility: 96, bestPractices: 94, seo: 99, lcp: 1.3, fcp: 0.9, cls: 0.02 },
  { id: '10', url: 'automatehub.io', brand: 'AutomateHub', performance: 86, accessibility: 93, bestPractices: 90, seo: 97, lcp: 1.7, fcp: 1.1, cls: 0.04 },
]

export const DEMO_USERS = [
  { id: '1', name: 'Admin User', email: 'admin@demo.com', role: 'ADMIN', status: 'ACTIVE', createdAt: '2024-06-15', lastLogin: '2025-01-15', articlesCount: 0, avatar: 'A' },
  { id: '2', name: 'SEO Manager', email: 'seo@demo.com', role: 'SEO', status: 'ACTIVE', createdAt: '2024-07-20', lastLogin: '2025-01-15', articlesCount: 0, avatar: 'S' },
  { id: '3', name: 'Sarah Chen', email: 'sarah@demo.com', role: 'WRITER', status: 'ACTIVE', createdAt: '2024-08-10', lastLogin: '2025-01-14', articlesCount: 47, avatar: 'S' },
  { id: '4', name: 'Mike Johnson', email: 'mike@demo.com', role: 'WRITER', status: 'ACTIVE', createdAt: '2024-08-15', lastLogin: '2025-01-14', articlesCount: 42, avatar: 'M' },
  { id: '5', name: 'Emma Wilson', email: 'emma@demo.com', role: 'WRITER', status: 'ACTIVE', createdAt: '2024-09-01', lastLogin: '2025-01-13', articlesCount: 38, avatar: 'E' },
  { id: '6', name: 'James Lee', email: 'james@demo.com', role: 'WRITER', status: 'ACTIVE', createdAt: '2024-09-10', lastLogin: '2025-01-12', articlesCount: 35, avatar: 'J' },
  { id: '7', name: 'Lisa Park', email: 'lisa@demo.com', role: 'WRITER', status: 'ACTIVE', createdAt: '2024-09-20', lastLogin: '2025-01-11', articlesCount: 31, avatar: 'L' },
  { id: '8', name: 'David Kim', email: 'david@demo.com', role: 'WRITER', status: 'ACTIVE', createdAt: '2024-10-01', lastLogin: '2025-01-10', articlesCount: 28, avatar: 'D' },
  { id: '9', name: 'Amy Zhang', email: 'amy@demo.com', role: 'WRITER', status: 'INACTIVE', createdAt: '2024-10-15', lastLogin: '2024-12-20', articlesCount: 24, avatar: 'A' },
  { id: '10', name: 'Tom Brown', email: 'tom@demo.com', role: 'WRITER', status: 'ACTIVE', createdAt: '2024-11-01', lastLogin: '2025-01-09', articlesCount: 19, avatar: 'T' },
]

export const STATUS_COLORS: Record<string, string> = {
  SUBMITTED: '#3b82f6',
  ACCEPTED: '#22c55e',
  SENT_TO_DEV: '#f59e0b',
  UNPUBLISHED: '#8b5cf6',
  PUBLISHED: '#06b6d4',
  LIVE: '#10b981',
  REJECTED: '#ef4444',
  PENDING: '#f59e0b',
}

export const STATUS_LABELS: Record<string, string> = {
  SUBMITTED: 'Submitted',
  ACCEPTED: 'Accepted',
  SENT_TO_DEV: 'Sent to Dev',
  UNPUBLISHED: 'Unpublished',
  PUBLISHED: 'Published',
  LIVE: 'Live',
  REJECTED: 'Rejected',
  PENDING: 'Pending',
  NOT_CONTACTED: 'Not Contacted',
  CONTACTED: 'Contacted',
  RESPONDED: 'Responded',
  NEGOTIATING: 'Negotiating',
  DEAL_LOCKED: 'Deal Locked',
  NO_RESPONSE: 'No Response',
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  REPORTED: 'Reported',
  RESOLVED: 'Resolved',
}

export const DEMO_PROSPECTS = [
  { id: '1', domain: 'hackernoon.com', dr: 85, email: 'editor@hackernoon.com', status: 'CONTACTED', niche: 'Tech', monthlyTraffic: '2.5M', lastContacted: '2025-01-14' },
  { id: '2', domain: 'dev.to', dr: 78, email: 'partnerships@dev.to', status: 'RESPONDED', niche: 'Developer', monthlyTraffic: '4.1M', lastContacted: '2025-01-13' },
  { id: '3', domain: 'medium.com', dr: 94, email: 'publications@medium.com', status: 'NEGOTIATING', niche: 'General', monthlyTraffic: '150M', lastContacted: '2025-01-12' },
  { id: '4', domain: 'producthunt.com', dr: 88, email: 'collab@producthunt.com', status: 'NOT_CONTACTED', niche: 'Startup', monthlyTraffic: '5.2M', lastContacted: null },
  { id: '5', domain: 'indiehackers.com', dr: 72, email: 'hello@indiehackers.com', status: 'DEAL_LOCKED', niche: 'Startup', monthlyTraffic: '1.8M', lastContacted: '2025-01-10' },
  { id: '6', domain: 'smashingmagazine.com', dr: 86, email: 'editorial@smashing.com', status: 'CONTACTED', niche: 'Design', monthlyTraffic: '3.2M', lastContacted: '2025-01-11' },
  { id: '7', domain: 'css-tricks.com', dr: 81, email: 'team@css-tricks.com', status: 'NO_RESPONSE', niche: 'Frontend', monthlyTraffic: '2.1M', lastContacted: '2025-01-05' },
  { id: '8', domain: 'sitepoint.com', dr: 79, email: 'editors@sitepoint.com', status: 'RESPONDED', niche: 'Developer', monthlyTraffic: '1.9M', lastContacted: '2025-01-09' },
]

export const DEMO_IMPOSTERS = [
  { id: '1', domain: 'technova-app.com', detectedAt: '2025-01-14', status: 'PENDING', similarity: 92, brandId: '1', brand: 'TechNova', type: 'Domain Squatting' },
  { id: '2', domain: 'cloudpeak-software.io', detectedAt: '2025-01-13', status: 'REPORTED', similarity: 87, brandId: '2', brand: 'CloudPeak', type: 'Phishing' },
  { id: '3', domain: 'dataflow-analytics.com', detectedAt: '2025-01-10', status: 'RESOLVED', similarity: 95, brandId: '3', brand: 'DataFlow', type: 'Trademark Infringement' },
  { id: '4', domain: 'secure-vault.net', detectedAt: '2025-01-08', status: 'PENDING', similarity: 89, brandId: '4', brand: 'SecureVault', type: 'Domain Squatting' },
  { id: '5', domain: 'growth-labs.io', detectedAt: '2025-01-05', status: 'REPORTED', similarity: 84, brandId: '5', brand: 'GrowthLabs', type: 'Competitor Impersonation' },
]

export const DEMO_AD_TAKEDOWNS = [
  { id: '1', platform: 'Google Ads', keyword: 'technova software', advertiser: 'fake-technova.com', status: 'PENDING', reportedAt: '2025-01-15', brandId: '1', brand: 'TechNova' },
  { id: '2', platform: 'Google Ads', keyword: 'cloudpeak cloud', advertiser: 'cloudpeak-deals.com', status: 'REPORTED', reportedAt: '2025-01-14', brandId: '2', brand: 'CloudPeak' },
  { id: '3', platform: 'Bing Ads', keyword: 'dataflow analytics', advertiser: 'data-flow.io', status: 'RESOLVED', reportedAt: '2025-01-10', brandId: '3', brand: 'DataFlow' },
  { id: '4', platform: 'Google Ads', keyword: 'securevault password', advertiser: 'secure-vault-app.com', status: 'PENDING', reportedAt: '2025-01-12', brandId: '4', brand: 'SecureVault' },
  { id: '5', platform: 'Meta Ads', keyword: 'growthlabs marketing', advertiser: 'growth-labs-tool.com', status: 'REPORTED', reportedAt: '2025-01-08', brandId: '5', brand: 'GrowthLabs' },
]

export const DEMO_EMAILS = [
  { id: '1', subject: 'Re: Guest Post Collaboration', from: 'editor@hackernoon.com', domain: 'hackernoon.com', status: 'UNREAD', receivedAt: '2025-01-15 10:30' },
  { id: '2', subject: 'Re: Link Placement Inquiry', from: 'partnerships@dev.to', domain: 'dev.to', status: 'READ', receivedAt: '2025-01-14 15:45' },
  { id: '3', subject: 'Re: Content Partnership', from: 'content@medium.com', domain: 'medium.com', status: 'REPLIED', receivedAt: '2025-01-13 09:20' },
  { id: '4', subject: 'Price Quote for Guest Post', from: 'editorial@smashing.com', domain: 'smashingmagazine.com', status: 'UNREAD', receivedAt: '2025-01-15 08:15' },
  { id: '5', subject: 'Follow-up: Backlink Opportunity', from: 'team@sitepoint.com', domain: 'sitepoint.com', status: 'READ', receivedAt: '2025-01-12 14:00' },
]

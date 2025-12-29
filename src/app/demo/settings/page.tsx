'use client'

import {
  Cog6ToothIcon,
  KeyIcon,
  BellIcon,
  PaintBrushIcon,
  ShieldCheckIcon,
  CreditCardIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline'

export default function DemoSettingsPage() {
  return (
    <div className="page-container">
      <div className="page-content">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <Cog6ToothIcon className="h-6 w-6 text-gray-600 dark:text-gray-400" />
          </div>
          <div>
            <h1 className="page-title">Settings</h1>
            <p className="text-sm text-muted-foreground">Manage your account and preferences</p>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* API Keys */}
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <KeyIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold">API Keys</h3>
                <p className="text-xs text-muted-foreground">Manage your API integrations</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Zyte API</p>
                  <p className="text-xs text-muted-foreground">Connected</p>
                </div>
                <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded">
                  Active
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Google Search Console</p>
                  <p className="text-xs text-muted-foreground">OAuth connected</p>
                </div>
                <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded">
                  Active
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">PageSpeed API</p>
                  <p className="text-xs text-muted-foreground">Not configured</p>
                </div>
                <button className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded opacity-50 cursor-not-allowed" disabled>
                  Connect
                </button>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                <BellIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold">Notifications</h3>
                <p className="text-xs text-muted-foreground">Configure your alerts</p>
              </div>
            </div>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 bg-muted/50 rounded-lg cursor-not-allowed opacity-70">
                <div>
                  <p className="text-sm font-medium">Email notifications</p>
                  <p className="text-xs text-muted-foreground">Receive updates via email</p>
                </div>
                <input type="checkbox" className="toggle" defaultChecked disabled />
              </label>
              <label className="flex items-center justify-between p-3 bg-muted/50 rounded-lg cursor-not-allowed opacity-70">
                <div>
                  <p className="text-sm font-medium">Ranking alerts</p>
                  <p className="text-xs text-muted-foreground">Alert on significant changes</p>
                </div>
                <input type="checkbox" className="toggle" defaultChecked disabled />
              </label>
              <label className="flex items-center justify-between p-3 bg-muted/50 rounded-lg cursor-not-allowed opacity-70">
                <div>
                  <p className="text-sm font-medium">Weekly digest</p>
                  <p className="text-xs text-muted-foreground">Weekly summary report</p>
                </div>
                <input type="checkbox" className="toggle" disabled />
              </label>
            </div>
          </div>

          {/* Appearance */}
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <PaintBrushIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold">Appearance</h3>
                <p className="text-xs text-muted-foreground">Customize the interface</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Theme</p>
                  <p className="text-xs text-muted-foreground">Light or dark mode</p>
                </div>
                <select className="input-field w-auto text-sm py-1 opacity-50 cursor-not-allowed" disabled>
                  <option>System</option>
                  <option>Light</option>
                  <option>Dark</option>
                </select>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Compact mode</p>
                  <p className="text-xs text-muted-foreground">Reduce spacing</p>
                </div>
                <input type="checkbox" className="toggle" disabled />
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <ShieldCheckIcon className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="font-semibold">Security</h3>
                <p className="text-xs text-muted-foreground">Account security settings</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Two-factor authentication</p>
                  <p className="text-xs text-muted-foreground">Add extra security</p>
                </div>
                <button className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded opacity-50 cursor-not-allowed" disabled>
                  Enable
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Change password</p>
                  <p className="text-xs text-muted-foreground">Update your password</p>
                </div>
                <button className="px-2 py-0.5 text-xs font-medium bg-muted text-foreground rounded opacity-50 cursor-not-allowed" disabled>
                  Change
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Active sessions</p>
                  <p className="text-xs text-muted-foreground">1 active session</p>
                </div>
                <button className="px-2 py-0.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded opacity-50 cursor-not-allowed" disabled>
                  Revoke all
                </button>
              </div>
            </div>
          </div>

          {/* Billing */}
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <CreditCardIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold">Billing</h3>
                <p className="text-xs text-muted-foreground">Subscription and payment</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold">Pro Plan</p>
                  <span className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded">
                    Active
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">$99/month • Renews Jan 15, 2025</p>
              </div>
              <button className="w-full p-3 text-sm font-medium text-muted-foreground bg-muted/50 rounded-lg opacity-50 cursor-not-allowed" disabled>
                Manage Subscription
              </button>
            </div>
          </div>

          {/* Organization */}
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
                <BuildingOfficeIcon className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold">Organization</h3>
                <p className="text-xs text-muted-foreground">Company settings</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium">Demo Company</p>
                <p className="text-xs text-muted-foreground">10 brands • 34 apps • 10 users</p>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Default timezone</p>
                  <p className="text-xs text-muted-foreground">UTC-8 (Pacific)</p>
                </div>
                <GlobeAltIcon className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="card p-4 mt-6 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
          <p className="text-sm text-amber-800 dark:text-amber-300">
            <span className="font-semibold">Demo Mode:</span> Settings are view-only in the demo. Get full access to customize your experience.
          </p>
        </div>
      </div>
    </div>
  )
}

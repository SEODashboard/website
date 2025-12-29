'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  ChartBarIcon,
  ChevronDownIcon,
  SunIcon,
  Bars3Icon,
  XMarkIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Dashboard', href: '/demo' },
  { name: 'App Rankings', href: '/demo/app-rankings' },
  { name: 'Brands', href: '/demo/brands' },
  { name: 'Keywords', href: '/demo/keywords' },
  { name: 'Articles', href: '/demo/articles' },
  { name: 'Backlinks', href: '/demo/backlinks' },
  { name: 'PageSpeed', href: '/demo/pagespeed' },
  {
    name: 'Link Directory',
    href: '/demo/backlink-directory',
    children: [
      { name: 'All Domains', href: '/demo/backlink-directory/domains' },
      { name: 'Prospects', href: '/demo/backlink-directory/prospects' },
      { name: 'Mail', href: '/demo/backlink-directory/mail' },
    ]
  },
  {
    name: 'Admin',
    href: '/demo/admin',
    children: [
      { name: 'Users', href: '/demo/admin/users' },
      { name: 'Settings', href: '/demo/settings' },
    ]
  },
]

function DemoNavbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [showBanner, setShowBanner] = useState(true)

  return (
    <>
      {/* Demo Banner */}
      {showBanner && (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SparklesIcon className="h-4 w-4" />
              <span className="text-sm font-medium">
                Interactive demo with sample data.{' '}
                <Link href="/#pricing" className="underline hover:no-underline">
                  Get full access for $99 →
                </Link>
              </span>
            </div>
            <button onClick={() => setShowBanner(false)} className="p-1 hover:bg-white/10 rounded">
              <XMarkIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Nav */}
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-12">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/demo" className="flex items-center gap-2">
                <div className="w-7 h-7 bg-primary rounded-md flex items-center justify-center">
                  <ChartBarIcon className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-sm font-semibold text-foreground hidden sm:block">
                  SEO Dashboard
                </span>
                <span className="text-xs px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded font-medium">
                  DEMO
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:items-center md:gap-0.5">
              {navigation.map((item) => {
                const isActive = pathname === item.href ||
                  (item.href !== '/demo' && pathname.startsWith(item.href))

                if (item.children) {
                  const isDropdownOpen = openDropdown === item.name
                  return (
                    <div key={item.name} className="relative">
                      <button
                        onClick={() => setOpenDropdown(isDropdownOpen ? null : item.name)}
                        className={`px-2.5 py-1.5 text-sm rounded-md transition-colors flex items-center gap-1 ${
                          isActive
                            ? 'text-primary font-medium'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        }`}
                      >
                        {item.name}
                        <ChevronDownIcon className={`h-3 w-3 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isDropdownOpen && (
                        <div className="absolute left-0 mt-1 w-40 bg-popover border border-border rounded-md shadow-lg py-1 z-50">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className={`block px-3 py-1.5 text-sm transition-colors ${
                                pathname === child.href
                                  ? 'bg-accent text-accent-foreground'
                                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                              }`}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-2.5 py-1.5 text-sm rounded-md transition-colors ${
                      isActive
                        ? 'text-primary font-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </div>

            {/* User Menu */}
            <div className="hidden md:flex md:items-center md:gap-2">
              <button className="p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                <SunIcon className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2 p-1 rounded-md hover:bg-muted transition-colors cursor-pointer">
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
                  D
                </div>
                <span className="text-sm text-foreground">Demo User</span>
                <span className="text-xs px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded">
                  ADMIN
                </span>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 rounded-md hover:bg-muted transition-colors"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className="h-5 w-5 text-foreground" />
                ) : (
                  <Bars3Icon className="h-5 w-5 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-3 py-2 space-y-0.5">
              {navigation.map((item) => {
                const isActive = pathname === item.href ||
                  (item.href !== '/demo' && pathname.startsWith(item.href))

                if (item.children) {
                  return (
                    <div key={item.name}>
                      <div className={`px-3 py-2 text-sm font-medium rounded-md ${
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      }`}>
                        {item.name}
                      </div>
                      <div className="ml-4 space-y-0.5">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block px-3 py-2 text-sm rounded-md transition-colors ${
                              pathname === child.href
                                ? 'text-primary bg-primary/5'
                                : 'text-muted-foreground hover:bg-muted'
                            }`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'text-primary bg-primary/5'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </nav>
    </>
  )
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DemoNavbar />
      <div className="min-h-screen bg-[hsl(var(--page-background))]">
        {children}
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link
          href="/#pricing"
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-full shadow-lg hover:opacity-90 transition-all"
        >
          Get Full Access — $99
        </Link>
      </div>
    </>
  )
}

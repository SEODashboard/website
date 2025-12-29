'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { GITHUB_URLS, SETUP_EMAIL } from '@/lib/constants'

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#fafafa] overflow-x-hidden">
      {/* Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-200/40 via-indigo-200/30 to-transparent blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-sky-200/30 via-blue-200/20 to-transparent blur-3xl" />
        <div className="absolute -bottom-40 right-1/3 w-[400px] h-[400px] rounded-full bg-gradient-to-t from-indigo-200/30 via-blue-200/20 to-transparent blur-3xl" />
      </div>

      {/* Nav */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/70 backdrop-blur-xl border-b border-gray-200/50' : ''}`}>
        <nav className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="text-[15px] font-semibold text-gray-900">SEO Dashboard</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[13px] text-gray-500 hover:text-gray-900 transition-colors">Features</a>
            <a href="#deploy" className="text-[13px] text-gray-500 hover:text-gray-900 transition-colors">Deploy</a>
            <a href={GITHUB_URLS.repo} className="text-[13px] text-gray-500 hover:text-gray-900 transition-colors">GitHub</a>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-[13px] text-gray-600 hover:text-gray-900 transition-colors px-3 py-2">
              Login
            </Link>
            <a
              href={GITHUB_URLS.repo}
              className="text-[13px] font-medium text-white bg-gray-900 hover:bg-gray-800 px-4 py-2 rounded-full transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Star on GitHub
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-100 to-emerald-50 border border-emerald-200/60 mb-8">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[12px] font-medium text-emerald-700">100% Free & Open Source</span>
          </div>

          <h1 className="text-[2.75rem] md:text-[4rem] lg:text-[4.5rem] font-bold tracking-tight text-gray-900 leading-[1.1]">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">
              Free
            </span> SEO Dashboard
            <br />
            <span className="text-gray-900">for agencies</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Track rankings, manage content, build links, and protect your brands.
            <span className="text-gray-900 font-medium"> Self-host it. Own your data. Forever free.</span>
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={GITHUB_URLS.deploy}
              className="group relative inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 22.525H0l12-21.05 12 21.05z" />
              </svg>
              <span>Deploy to Vercel</span>
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-gray-700 bg-white rounded-full border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Live Demo</span>
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-[13px] text-gray-400">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              No license needed
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              5-minute deploy
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              MIT License
            </span>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 md:mt-24 mx-auto max-w-6xl px-4">
          <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-2xl shadow-gray-900/10 ring-1 ring-gray-900/5">
            <div className="bg-[#1a1a1a] px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
                <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
                <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-[#2a2a2a] rounded-md px-3 py-1">
                  <span className="text-[11px] text-gray-400">seo.yourdomain.com</span>
                </div>
              </div>
            </div>
            <div className="aspect-[16/10] bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] relative">
              <div className="absolute inset-0 p-4 md:p-6">
                <div className="h-full flex gap-4">
                  <div className="hidden md:block w-48 bg-[#141414] rounded-lg p-3">
                    <div className="space-y-1">
                      {['Dashboard', 'Keywords', 'Articles', 'Backlinks', 'Brands'].map((item, i) => (
                        <div key={item} className={`px-3 py-2 rounded-md text-[12px] ${i === 0 ? 'bg-white/10 text-white' : 'text-gray-500'}`}>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        { label: 'Keywords', value: '2,847', change: '+12%' },
                        { label: 'Avg Position', value: '8.3', change: '+2.1' },
                        { label: 'Articles', value: '156', change: '+8' },
                        { label: 'Backlinks', value: '1,203', change: '+34' },
                      ].map((stat) => (
                        <div key={stat.label} className="bg-[#141414] rounded-lg p-3 md:p-4">
                          <div className="text-[10px] md:text-[11px] text-gray-500">{stat.label}</div>
                          <div className="mt-1 text-lg md:text-2xl font-semibold text-white">{stat.value}</div>
                          <div className="text-[10px] text-emerald-400">{stat.change}</div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-[#141414] rounded-lg p-4 h-32 md:h-48">
                      <div className="text-[11px] text-gray-500 mb-3">Ranking Trends</div>
                      <div className="h-full flex items-end gap-1">
                        {[40, 55, 45, 60, 75, 65, 80, 70, 85, 90, 75, 95].map((h, i) => (
                          <div key={i} className="flex-1 bg-gradient-to-t from-blue-600/80 to-blue-400/40 rounded-sm" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-y border-gray-200/60 bg-white/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 22.525H0l12-21.05 12 21.05z" />
                </svg>
              </div>
              <div>
                <div className="text-[13px] font-medium text-gray-900">Vercel</div>
                <div className="text-[11px] text-gray-500">One-click deploy</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#3ECF8E] flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <div>
                <div className="text-[13px] font-medium text-gray-900">Neon</div>
                <div className="text-[11px] text-gray-500">Free Postgres</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <div>
                <div className="text-[13px] font-medium text-gray-900">Open Source</div>
                <div className="text-[11px] text-gray-500">MIT License</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 md:py-32 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <p className="text-blue-600 font-semibold text-sm tracking-wide uppercase mb-3">Features</p>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
              Everything you need to dominate SEO
            </h2>
            <p className="mt-5 text-xl text-gray-500 max-w-2xl mx-auto">
              Built by an agency that got tired of juggling 10 different tools.
            </p>
          </div>

          {/* Feature 1 - Rank Tracking */}
          <div className="mb-6">
            <div className="group relative overflow-hidden rounded-3xl bg-[#0a0a0a] p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-blue-400 text-xs font-medium">Rank Tracking</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Track every keyword,<br />across every brand
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    Monitor Google rankings and app store positions. Get historical trends, daily updates, and instant alerts when positions change.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {['Google SERP', 'App Store', 'Play Store', 'Historical Data'].map((tag) => (
                      <span key={tag} className="px-3 py-1.5 rounded-lg bg-white/5 text-gray-400 text-xs border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-[#141414] rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-white text-sm font-medium">Keyword Rankings</span>
                      <span className="text-emerald-400 text-xs">+12 positions</span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { keyword: 'best crm software', pos: 3, change: '+2' },
                        { keyword: 'crm for startups', pos: 1, change: '-' },
                        { keyword: 'free crm tools', pos: 7, change: '+5' },
                      ].map((row) => (
                        <div key={row.keyword} className="flex items-center justify-between py-2 border-b border-white/5">
                          <span className="text-gray-300 text-sm">{row.keyword}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-white font-mono text-sm">#{row.pos}</span>
                            <span className={`text-xs ${row.change === '-' ? 'text-gray-500' : 'text-emerald-400'}`}>{row.change}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-blue-500/20 blur-2xl"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 p-8 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100 to-transparent rounded-bl-full opacity-50"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-5 shadow-lg shadow-emerald-500/25">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Content Workflow</h3>
                <p className="text-gray-500 leading-relaxed mb-5">
                  From brief to published. Track writers, manage reviews, run AI detection.
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {['bg-blue-500', 'bg-purple-500', 'bg-pink-500'].map((bg, i) => (
                      <div key={i} className={`w-6 h-6 rounded-full ${bg} border-2 border-white`}></div>
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">3 articles in review</span>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 p-8 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-full opacity-50"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-5 shadow-lg shadow-blue-500/25">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Link Building</h3>
                <p className="text-gray-500 leading-relaxed mb-5">
                  Prospect pipeline, outreach tracking, and a domain directory with pricing history.
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span className="text-gray-600">47 prospects</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-gray-600">12 in outreach</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 p-8 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-100 to-transparent rounded-bl-full opacity-50"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center mb-5 shadow-lg shadow-rose-500/25">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Brand Protection</h3>
                <p className="text-gray-500 leading-relaxed mb-5">
                  Detect imposter domains and track Google Ads trademark takedowns.
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-100">
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
                  <span className="text-rose-700 text-xs font-medium">2 imposters detected</span>
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Feature */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 p-8 md:p-12">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-emerald-400 text-xs font-medium">Privacy First</span>
              </div>
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">
                Your data stays on your servers.<br />
                <span className="text-gray-400">We never see it. Period.</span>
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-2xl">
                Self-hosted means exactly that. No analytics, no tracking, no third-party access.
                GDPR compliant by default because your data never leaves your infrastructure.
              </p>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: '🔒', label: 'Self-hosted' },
                  { icon: '🇪🇺', label: 'GDPR Ready' },
                  { icon: '🚫', label: 'No tracking' },
                  { icon: '✓', label: 'SOC2 friendly' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                    <span>{item.icon}</span>
                    <span className="text-white text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute top-1/2 right-12 -translate-y-1/2 hidden lg:block">
              <div className="relative">
                <div className="w-48 h-48 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deploy Section */}
      <section id="deploy" className="py-24 md:py-32 px-6 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-200 text-gray-700 text-[12px] font-medium mb-4">
              5-minute setup
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Deploy in 3 steps
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              No complex DevOps. Click a button, paste credentials, done.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                step: '01',
                title: 'Create database',
                desc: 'Sign up at Neon.tech (free tier) and create a PostgreSQL database in 30 seconds.',
              },
              {
                step: '02',
                title: 'Deploy to Vercel',
                desc: 'Click the deploy button below. Enter your database URL and generate secrets.',
              },
              {
                step: '03',
                title: 'Add your API keys',
                desc: 'Configure Google, Zyte, and other integrations in the settings page.',
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-[64px] font-bold text-gray-100 leading-none mb-4">{item.step}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Deploy Buttons */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">Choose your deployment</h3>

              <div className="space-y-4">
                <a
                  href={GITHUB_URLS.deploy}
                  className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 22.525H0l12-21.05 12 21.05z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Deploy to Vercel</div>
                      <div className="text-sm text-gray-500">Recommended - One click deploy</div>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>

                <a
                  href={GITHUB_URLS.repo}
                  className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Clone from GitHub</div>
                      <div className="text-sm text-gray-500">Self-host anywhere</div>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-center text-sm text-gray-500">
                  Updates? Just redeploy from GitHub or run <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">git pull</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support / Pay What You Want */}
      <section className="py-24 md:py-32 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Need Help Card */}
            <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-8 md:p-10">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Need help with setup?</h3>
              <p className="text-gray-600 mb-6">
                Don't want to deal with deployment? We'll set everything up for you - database, Vercel, environment variables, the works.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Complete Vercel deployment',
                  'Database setup (Neon/Supabase)',
                  'Environment configuration',
                  '30-minute walkthrough call',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold text-gray-900">$50</span>
                <span className="text-gray-500">one-time</span>
              </div>
              <a
                href={`mailto:${SETUP_EMAIL}?subject=Setup%20Help%20Request`}
                className="inline-flex items-center justify-center w-full py-3 px-6 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
              >
                Request Setup Help
              </a>
            </div>

            {/* Pay What You Want Card */}
            <div className="rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 p-8 md:p-10">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Support the project</h3>
              <p className="text-gray-600 mb-6">
                SEO Dashboard is free forever. If it saves you time or money, consider supporting continued development.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Helps fund new features',
                  'Keeps the project maintained',
                  'Supports documentation & guides',
                  'No obligation - pay what you want',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold text-gray-900">$0+</span>
                <span className="text-gray-500">pay what you want</span>
              </div>
              <a
                href={GITHUB_URLS.sponsor}
                className="inline-flex items-center justify-center w-full py-3 px-6 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                Sponsor on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32 px-6 bg-gray-50">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Questions & Answers
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'Is this really free?',
                a: 'Yes. MIT licensed, no catch. Deploy it, modify it, use it commercially. The only costs are your own hosting (Vercel free tier works) and any API keys you bring.',
              },
              {
                q: 'What API keys do I need?',
                a: 'Depends on what features you use. Google OAuth for Gmail/Search Console integration, Zyte for imposter detection. All optional - the core dashboard works without them.',
              },
              {
                q: 'How do I get updates?',
                a: 'On Vercel: Redeploy from GitHub to pull latest changes. Self-hosted: git pull origin main. We recommend watching the GitHub repo for release notifications.',
              },
              {
                q: 'What does the $50 setup include?',
                a: 'We deploy everything for you: Vercel project, database setup, environment variables, and a 30-minute call to walk you through the dashboard.',
              },
              {
                q: 'Can I contribute?',
                a: 'Absolutely! Check the GitHub repo for open issues. PRs welcome for bug fixes, features, and documentation improvements.',
              },
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900">{faq.q}</h3>
                <p className="mt-2 text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            Your data. Your servers. Free forever.
          </h2>
          <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto">
            Stop paying monthly fees for SEO tools. Deploy your own dashboard in 5 minutes and own your data forever.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={GITHUB_URLS.deploy}
              className="inline-flex items-center gap-2 px-8 py-4 text-[15px] font-medium text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 22.525H0l12-21.05 12 21.05z" />
              </svg>
              <span>Deploy Now - Free</span>
            </a>
            <a
              href={GITHUB_URLS.repo}
              className="inline-flex items-center gap-2 px-8 py-4 text-[15px] font-medium text-gray-700 bg-white rounded-full border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-gray-900 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-900">SEO Dashboard</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href={GITHUB_URLS.repo} className="hover:text-gray-900 transition-colors">GitHub</a>
              <a href={GITHUB_URLS.issues} className="hover:text-gray-900 transition-colors">Issues</a>
              <a href={GITHUB_URLS.discussions} className="hover:text-gray-900 transition-colors">Discussions</a>
            </div>
            <p className="text-sm text-gray-400">
              MIT License - {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ChartBarIcon, EyeIcon, EyeSlashIcon, UserIcon, ShieldCheckIcon, PencilSquareIcon } from '@heroicons/react/24/outline'

const DEMO_USERS = [
  { email: 'admin@demo.com', password: 'demo123', role: 'ADMIN', name: 'Admin User', description: 'Full access to all features' },
  { email: 'seo@demo.com', password: 'demo123', role: 'SEO', name: 'SEO Manager', description: 'Access to SEO tools and reports' },
  { email: 'writer@demo.com', password: 'demo123', role: 'WRITER', name: 'Content Writer', description: 'Access to article management only' },
]

export default function DemoLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    const user = DEMO_USERS.find(u => u.email === email && u.password === password)

    setTimeout(() => {
      if (user) {
        // Store demo role in localStorage for demo purposes
        localStorage.setItem('demoRole', user.role)
        localStorage.setItem('demoUser', JSON.stringify(user))

        if (user.role === 'WRITER') {
          router.push('/demo/writer/articles')
        } else {
          router.push('/demo')
        }
      } else {
        setError('Invalid credentials. Use one of the demo accounts below.')
        setIsLoading(false)
      }
    }, 500)
  }

  const quickLogin = (user: typeof DEMO_USERS[0]) => {
    setEmail(user.email)
    setPassword(user.password)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4">
            <ChartBarIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">SEO Dashboard</h1>
          <p className="text-muted-foreground mt-1">Demo Login</p>
        </div>

        {/* Login Form */}
        <div className="card p-6 mb-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field w-full"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field w-full pr-10"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeSlashIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-2.5"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>

        {/* Demo Credentials */}
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Demo Accounts (Click to autofill)
          </h3>
          <div className="space-y-3">
            {DEMO_USERS.map((user) => (
              <button
                key={user.email}
                onClick={() => quickLogin(user)}
                className="w-full p-3 bg-muted/50 hover:bg-muted rounded-lg text-left transition-colors group"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    user.role === 'ADMIN' ? 'bg-purple-100 dark:bg-purple-900/30' :
                    user.role === 'SEO' ? 'bg-blue-100 dark:bg-blue-900/30' :
                    'bg-green-100 dark:bg-green-900/30'
                  }`}>
                    {user.role === 'ADMIN' ? (
                      <ShieldCheckIcon className={`h-5 w-5 text-purple-600 dark:text-purple-400`} />
                    ) : user.role === 'SEO' ? (
                      <UserIcon className={`h-5 w-5 text-blue-600 dark:text-blue-400`} />
                    ) : (
                      <PencilSquareIcon className={`h-5 w-5 text-green-600 dark:text-green-400`} />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{user.name}</span>
                      <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded ${
                        user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300' :
                        user.role === 'SEO' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300' :
                        'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300'
                      }`}>
                        {user.role}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{user.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs">
                      <span className="text-muted-foreground">
                        <span className="font-medium text-foreground">{user.email}</span>
                      </span>
                      <span className="text-muted-foreground">
                        Password: <span className="font-medium text-foreground">{user.password}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Back to Landing */}
        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to Landing Page
          </Link>
        </div>
      </div>
    </div>
  )
}

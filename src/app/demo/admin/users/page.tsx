'use client'

import { useState } from 'react'
import {
  UsersIcon,
  ShieldCheckIcon,
  UserIcon,
  PencilSquareIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline'
import { DEMO_USERS } from '@/lib/demo-data'

export default function DemoAdminUsersPage() {
  const [selectedRole, setSelectedRole] = useState<string>('all')
  const [search, setSearch] = useState('')

  const filteredUsers = DEMO_USERS.filter(user => {
    const matchesRole = selectedRole === 'all' || user.role === selectedRole
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    return matchesRole && matchesSearch
  })

  const adminCount = DEMO_USERS.filter(u => u.role === 'ADMIN').length
  const seoCount = DEMO_USERS.filter(u => u.role === 'SEO').length
  const writerCount = DEMO_USERS.filter(u => u.role === 'WRITER').length
  const activeCount = DEMO_USERS.filter(u => u.status === 'ACTIVE').length

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'ADMIN': return <ShieldCheckIcon className="h-4 w-4" />
      case 'SEO': return <UserIcon className="h-4 w-4" />
      case 'WRITER': return <PencilSquareIcon className="h-4 w-4" />
      default: return <UserIcon className="h-4 w-4" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
      case 'SEO': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
      case 'WRITER': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
    }
  }

  return (
    <div className="page-container">
      <div className="page-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <UsersIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h1 className="page-title">User Management</h1>
              <p className="text-sm text-muted-foreground">{DEMO_USERS.length} users total</p>
            </div>
          </div>
          <button className="btn-primary flex items-center gap-2 opacity-50 cursor-not-allowed" disabled>
            <PlusIcon className="h-4 w-4" />
            Add User
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 dark:bg-purple-900/30 p-2.5 rounded-lg">
                <ShieldCheckIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <div className="stat-label">Admins</div>
                <div className="stat-value">{adminCount}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-2.5 rounded-lg">
                <UserIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="stat-label">SEO Managers</div>
                <div className="stat-value">{seoCount}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 dark:bg-green-900/30 p-2.5 rounded-lg">
                <PencilSquareIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="stat-label">Writers</div>
                <div className="stat-value">{writerCount}</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2.5 rounded-lg">
                <CheckCircleIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <div className="stat-label">Active Users</div>
                <div className="stat-value">{activeCount}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field w-full pl-10"
            />
          </div>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Roles</option>
            <option value="ADMIN">Admin</option>
            <option value="SEO">SEO</option>
            <option value="WRITER">Writer</option>
          </select>
        </div>

        {/* Role Permissions Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="card p-4 border-l-4 border-l-purple-500">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheckIcon className="h-5 w-5 text-purple-600" />
              <h3 className="font-semibold text-sm">Admin</h3>
            </div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Full access to all features</li>
              <li>• User management</li>
              <li>• System settings</li>
              <li>• Billing & subscription</li>
            </ul>
          </div>
          <div className="card p-4 border-l-4 border-l-blue-500">
            <div className="flex items-center gap-2 mb-2">
              <UserIcon className="h-5 w-5 text-blue-600" />
              <h3 className="font-semibold text-sm">SEO Manager</h3>
            </div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• View dashboard & reports</li>
              <li>• Manage keywords & rankings</li>
              <li>• Manage backlinks</li>
              <li>• Review articles</li>
            </ul>
          </div>
          <div className="card p-4 border-l-4 border-l-green-500">
            <div className="flex items-center gap-2 mb-2">
              <PencilSquareIcon className="h-5 w-5 text-green-600" />
              <h3 className="font-semibold text-sm">Writer</h3>
            </div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Submit articles</li>
              <li>• View own articles</li>
              <li>• Edit draft articles</li>
              <li>• No admin access</li>
            </ul>
          </div>
        </div>

        {/* Users Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">User</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Email</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Role</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Articles</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Last Login</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                          user.role === 'SEO' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                          'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        }`}>
                          {user.avatar}
                        </div>
                        <span className="text-sm font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{user.email}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded ${getRoleColor(user.role)}`}>
                        {getRoleIcon(user.role)}
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {user.status === 'ACTIVE' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          <CheckCircleIcon className="h-3 w-3" />
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400">
                          <XCircleIcon className="h-3 w-3" />
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-center font-medium">
                      {user.articlesCount > 0 ? user.articlesCount : '-'}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {new Date(user.lastLogin).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground transition-colors opacity-50 cursor-not-allowed" disabled>
                          <PencilSquareIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

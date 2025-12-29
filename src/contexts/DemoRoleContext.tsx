'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type DemoRole = 'ADMIN' | 'SEO' | 'WRITER'

interface DemoRoleContextType {
  role: DemoRole
  setRole: (role: DemoRole) => void
  userName: string
}

const DemoRoleContext = createContext<DemoRoleContextType | undefined>(undefined)

const ROLE_NAMES: Record<DemoRole, string> = {
  ADMIN: 'Admin User',
  SEO: 'SEO Manager',
  WRITER: 'Content Writer',
}

export function DemoRoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<DemoRole>('ADMIN')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('demo-role') as DemoRole
    if (saved && ['ADMIN', 'SEO', 'WRITER'].includes(saved)) {
      setRoleState(saved)
    }
  }, [])

  const setRole = (newRole: DemoRole) => {
    setRoleState(newRole)
    localStorage.setItem('demo-role', newRole)
  }

  if (!mounted) {
    return null
  }

  return (
    <DemoRoleContext.Provider value={{ role, setRole, userName: ROLE_NAMES[role] }}>
      {children}
    </DemoRoleContext.Provider>
  )
}

export function useDemoRole() {
  const context = useContext(DemoRoleContext)
  if (!context) {
    throw new Error('useDemoRole must be used within DemoRoleProvider')
  }
  return context
}

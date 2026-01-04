'use client'

import { useState } from 'react'
import {
  RocketLaunchIcon,
  CheckCircleIcon,
  ClipboardDocumentIcon,
  ArrowTopRightOnSquareIcon,
  ServerIcon,
  KeyIcon,
  ShieldCheckIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { CheckIcon } from '@heroicons/react/24/solid'

const VERCEL_DEPLOY_URL = 'https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSEODashboard%2Freleases&env=DATABASE_URL,DIRECT_URL,NEXTAUTH_SECRET,ENCRYPTION_KEY&envDescription=Required%20environment%20variables&envLink=https%3A%2F%2Fgithub.com%2FSEODashboard%2Freleases%23getting-environment-variables&project-name=seo-dashboard&repository-name=seo-dashboard'

interface ChecklistItem {
  id: string
  label: string
  description: string
  checked: boolean
}

export default function DeployPage() {
  const [showModal, setShowModal] = useState(false)
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: 'neon', label: 'Created Neon database', description: 'DATABASE_URL & DIRECT_URL ready', checked: false },
    { id: 'nextauth', label: 'Generated NEXTAUTH_SECRET', description: 'Random 32-byte key', checked: false },
    { id: 'encryption', label: 'Generated ENCRYPTION_KEY', description: 'Random 32-byte key', checked: false },
  ])
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const allChecked = checklist.every(item => item.checked)

  const toggleCheck = (id: string) => {
    setChecklist(prev => prev.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ))
  }

  const generateSecret = () => {
    const array = new Uint8Array(32)
    crypto.getRandomValues(array)
    return btoa(String.fromCharCode.apply(null, Array.from(array)))
  }

  const copyToClipboard = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const handleDeployClick = () => {
    if (allChecked) {
      window.open(VERCEL_DEPLOY_URL, '_blank')
    } else {
      setShowModal(true)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-100/50 via-indigo-100/30 to-transparent blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-purple-100/40 via-blue-100/20 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            <RocketLaunchIcon className="h-4 w-4" />
            One-Click Deploy
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Deploy SEO Dashboard</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get your self-hosted SEO command center running in under 5 minutes.
            Just prepare 4 environment variables and click deploy.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Step 1: Neon Database */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <ServerIcon className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Step 1: Create Database</h2>
                <p className="text-sm text-gray-500">Free PostgreSQL on Neon</p>
              </div>
            </div>

            <ol className="space-y-2 text-sm text-gray-600 mb-4">
              <li className="flex gap-2">
                <span className="font-medium text-gray-900">1.</span>
                Go to <a href="https://neon.tech" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">neon.tech</a> and sign up
              </li>
              <li className="flex gap-2">
                <span className="font-medium text-gray-900">2.</span>
                Click &quot;New Project&quot; → name it &quot;seo-dashboard&quot;
              </li>
              <li className="flex gap-2">
                <span className="font-medium text-gray-900">3.</span>
                Copy <strong>Pooled</strong> connection string → <code className="bg-gray-100 px-1 rounded">DATABASE_URL</code>
              </li>
              <li className="flex gap-2">
                <span className="font-medium text-gray-900">4.</span>
                Copy <strong>Direct</strong> connection string → <code className="bg-gray-100 px-1 rounded">DIRECT_URL</code>
              </li>
            </ol>

            <a
              href="https://neon.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Open Neon Console
              <ArrowTopRightOnSquareIcon className="h-4 w-4" />
            </a>
          </div>

          {/* Step 2: Generate Secrets */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <KeyIcon className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Step 2: Generate Secrets</h2>
                <p className="text-sm text-gray-500">Click to generate secure keys</p>
              </div>
            </div>

            <div className="space-y-3">
              <SecretGenerator
                label="NEXTAUTH_SECRET"
                onGenerate={generateSecret}
                onCopy={(value) => copyToClipboard(value, 'nextauth')}
                copied={copiedKey === 'nextauth'}
              />
              <SecretGenerator
                label="ENCRYPTION_KEY"
                onGenerate={generateSecret}
                onCopy={(value) => copyToClipboard(value, 'encryption')}
                copied={copiedKey === 'encryption'}
              />
            </div>

            <p className="mt-4 text-xs text-gray-500">
              These are random 32-byte base64 keys. Generate new ones for each deployment.
            </p>
          </div>
        </div>

        {/* Checklist */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-8">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircleIcon className="h-5 w-5 text-gray-400" />
            Pre-Deploy Checklist
          </h3>
          <div className="space-y-3">
            {checklist.map((item) => (
              <label
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                    item.checked
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300'
                  }`}
                  onClick={() => toggleCheck(item.id)}
                >
                  {item.checked && <CheckIcon className="h-3 w-3 text-white" />}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${item.checked ? 'text-green-700' : 'text-gray-900'}`}>
                    {item.label}
                  </p>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Deploy Button */}
        <div className="text-center">
          <button
            onClick={handleDeployClick}
            className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
              allChecked
                ? 'bg-black text-white hover:bg-gray-800 hover:scale-[1.02] active:scale-[0.98]'
                : 'bg-gray-900 text-white hover:bg-gray-800'
            }`}
          >
            <svg className="h-6 w-6" viewBox="0 0 76 76" fill="currentColor">
              <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
            </svg>
            Deploy to Vercel
          </button>
          {!allChecked && (
            <p className="mt-3 text-sm text-gray-500">
              Complete the checklist above, or click to continue anyway
            </p>
          )}
        </div>

        {/* What you&apos;ll need modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="h-6 w-6 text-amber-500" />
                  <h3 className="font-semibold text-gray-900">Before You Deploy</h3>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <XMarkIcon className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              <p className="text-gray-600 mb-4">
                Vercel will ask for these 4 environment variables. Make sure you have them ready:
              </p>

              <div className="space-y-2 mb-6">
                {[
                  { name: 'DATABASE_URL', source: 'From Neon (Pooled)' },
                  { name: 'DIRECT_URL', source: 'From Neon (Direct)' },
                  { name: 'NEXTAUTH_SECRET', source: 'Generated above' },
                  { name: 'ENCRYPTION_KEY', source: 'Generated above' },
                ].map((env) => (
                  <div key={env.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <code className="font-mono text-sm text-gray-900">{env.name}</code>
                    <span className="text-sm text-gray-500">{env.source}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-medium transition-colors"
                >
                  Go Back
                </button>
                <a
                  href={VERCEL_DEPLOY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2 bg-black text-white rounded-xl hover:bg-gray-800 font-medium transition-colors text-center"
                >
                  Continue to Vercel
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function SecretGenerator({
  label,
  onGenerate,
  onCopy,
  copied
}: {
  label: string
  onGenerate: () => string
  onCopy: (value: string) => void
  copied: boolean
}) {
  const [value, setValue] = useState('')

  const handleGenerate = () => {
    const secret = onGenerate()
    setValue(secret)
  }

  const handleCopy = () => {
    if (value) {
      onCopy(value)
    }
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          readOnly
          placeholder="Click Generate →"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono bg-gray-50"
        />
        <button
          onClick={handleGenerate}
          className="px-3 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors"
        >
          Generate
        </button>
        <button
          onClick={handleCopy}
          disabled={!value}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {copied ? (
            <CheckIcon className="h-4 w-4 text-green-600" />
          ) : (
            <ClipboardDocumentIcon className="h-4 w-4 text-gray-600" />
          )}
        </button>
      </div>
    </div>
  )
}

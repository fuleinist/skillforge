'use client'

import { useState, useMemo } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SEED_SERVERS } from '@/lib/data'
import { StarRating, CategoryBadge } from '@/lib/components'
import InstallButton from '@/components/InstallButton'
import ToastContainer from '@/components/Toast'

interface ServerPageProps {
  params: { slug: string }
}

// StarRating and CategoryBadge are now imported from @/lib/components

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <svg
          key={star}
          className={`w-5 h-5 ${star <= rating ? 'text-warning fill-warning' : 'text-border'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-2 text-lg text-text-primary">{rating.toFixed(1)}</span>
    </div>
  )
}

function CategoryBadge({ category }: { category: string }) {
  const colors: Record<string, string> = {
    Code: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Data: 'bg-green-500/20 text-green-400 border-green-500/30',
    DevOps: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    AI: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    Custom: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  }
  return (
    <span className={`px-3 py-1 text-sm font-medium rounded border ${colors[category] || colors.Custom}`}>
      {category}
    </span>
  )
}

export default function ServerPage({ params }: ServerPageProps) {
  const [activeTab, setActiveTab] = useState<'readme' | 'versions' | 'stats'>('readme')

  const server = useMemo(() => SEED_SERVERS.find(s => s.slug === params.slug), [params.slug])

  if (!server) {
    notFound()
  }

  const tabs = [
    { id: 'readme', label: 'README' },
    { id: 'versions', label: 'Versions' },
    { id: 'stats', label: 'Stats' },
  ]

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </Link>
          </div>
          <nav className="flex items-center gap-6">
            <a href="/" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Browse</a>
            <a href="/submit" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Submit Server</a>
          </nav>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title Section */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">⚡</span>
                <CategoryBadge category={server.category} size="lg" />
              </div>
              <h1 className="font-mono text-2xl font-bold text-text-primary mb-3">
                {server.name}
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed">
                {server.description}
              </p>
            </div>

            {/* Tabs */}
            <div className="border-b border-border mb-6">
              <div className="flex gap-6">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`
                      pb-3 text-sm font-medium transition-colors relative
                      ${activeTab === tab.id
                        ? 'text-primary'
                        : 'text-text-secondary hover:text-text-primary'
                      }
                    `}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-surface rounded-xl border border-border p-6">
              {activeTab === 'readme' && (
                <div className="prose prose-invert max-w-none">
                  <h2 className="text-xl font-semibold text-text-primary mb-4">About</h2>
                  <p className="text-text-secondary leading-relaxed">{server.readme}</p>
                  
                  <h3 className="text-lg font-semibold text-text-primary mt-6 mb-3">Quick Start</h3>
                  <div className="bg-background rounded-lg p-4 font-mono text-sm">
                    <code className="text-primary">npx @skillforge/{server.slug}</code>
                  </div>
                </div>
              )}

              {activeTab === 'versions' && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-text-primary mb-4">Version History</h2>
                  {server.versions.map((version, i) => (
                    <div key={i} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono font-semibold text-primary">v{version.version}</span>
                        <span className="text-xs text-text-secondary">{version.releasedAt}</span>
                      </div>
                      <p className="text-sm text-text-secondary">{version.changelog}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'stats' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-text-primary mb-4">Statistics</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-background rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-primary">{server.stars.toLocaleString()}</p>
                      <p className="text-sm text-text-secondary">GitHub Stars</p>
                    </div>
                    <div className="bg-background rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-success">{server.installCount.toLocaleString()}</p>
                      <p className="text-sm text-text-secondary">Total Installs</p>
                    </div>
                  </div>
                  <div className="bg-background rounded-lg p-4">
                    <p className="text-sm text-text-secondary mb-1">Rating</p>
                    <StarRating rating={server.rating} size="lg" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              {/* Install Card */}
              <div className="bg-surface rounded-xl border border-border p-6">
                <h3 className="font-mono font-semibold text-text-primary mb-4">Install</h3>
                <div className="mb-4">
                  <p className="text-xs text-text-secondary mb-1">npm package</p>
                  <code className="text-sm font-mono text-primary">{server.npmPackage}</code>
                </div>
                <InstallButton packageName={server.slug} />
              </div>

              {/* Metadata Card */}
              <div className="bg-surface rounded-xl border border-border p-6">
                <h3 className="font-mono font-semibold text-text-primary mb-4">Details</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Author</dt>
                    <dd className="text-text-primary">{server.submittedBy}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">License</dt>
                    <dd className="text-text-primary">MIT</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Last Updated</dt>
                    <dd className="text-text-primary">{server.submittedAt}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Latest Version</dt>
                    <dd className="text-primary font-mono">{server.versions[0]?.version}</dd>
                  </div>
                </dl>
              </div>

              {/* Source Link */}
              <a
                href={server.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-background rounded-lg border border-border text-text-secondary hover:text-text-primary hover:border-primary/50 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer />
    </main>
  )
}

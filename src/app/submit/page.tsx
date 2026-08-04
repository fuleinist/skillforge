'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { showToast } from '@/components/Toast'
import ToastContainer from '@/components/Toast'

interface PreviewData {
  owner: string
  repo: string
  name: string
  description: string
  stars: number
  npmPackage: string | null
  readme: string | null
  logo: string | null
}

export default function SubmitPage() {
  const [githubUrl, setGithubUrl] = useState('')
  const [preview, setPreview] = useState<PreviewData | null>(null)
  const [previewLoading, setPreviewLoading] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const parseOwnerRepo = (url: string): [string, string] | null => {
    const match = url.match(/github\.com\/([\w-]+)\/([\w.-]+)/)
    return match ? [match[1], match[2]] : null
  }

  const fetchPreview = async (url: string) => {
    const githubRegex = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+(\/.+)?$/
    if (!githubRegex.test(url)) {
      setPreview(null)
      return
    }

    const parsed = parseOwnerRepo(url)
    if (!parsed) {
      setPreview(null)
      return
    }
    const [owner, repo] = parsed

    setPreviewLoading(true)
    try {
      const res = await fetch(`/api/discover?owner=${owner}&repo=${repo}`)
      if (!res.ok) {
        setPreview(null)
        return
      }
      const data = await res.json()
      setPreview({
        owner,
        repo,
        name: data.name,
        description: data.description ?? '',
        stars: data.stars ?? 0,
        npmPackage: data.npmPackage ?? null,
        readme: data.readme ?? null,
        logo: `https://github.com/${owner}.png`,
      })
    } catch {
      setPreview(null)
    } finally {
      setPreviewLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!githubUrl.trim()) {
      showToast('Please enter a GitHub URL', 'error')
      return
    }

    const githubRegex = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+(\/.+)?$/
    if (!githubRegex.test(githubUrl)) {
      showToast('Please enter a valid GitHub repository URL', 'error')
      return
    }

    const parsed = parseOwnerRepo(githubUrl)
    if (!parsed) {
      showToast('Please enter a valid GitHub repository URL', 'error')
      return
    }
    const [owner, repo] = parsed

    setLoading(true)

    try {
      // Use live preview data if available, otherwise fetch metadata on submit
      let meta = preview
      if (!meta || meta.repo !== repo || meta.owner !== owner) {
        try {
          const res = await fetch(`/api/discover?owner=${owner}&repo=${repo}`)
          if (res.ok) {
            const data = await res.json()
            meta = {
              owner,
              repo,
              name: data.name,
              description: data.description ?? '',
              stars: data.stars ?? 0,
              npmPackage: data.npmPackage ?? null,
              readme: data.readme ?? null,
              logo: null,
            }
          }
        } catch {
          // fall through — server-side POST handles missing metadata
        }
      }

      const res = await fetch('/api/servers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          githubUrl: `https://github.com/${owner}/${repo}`,
          owner,
          repo,
          name: meta?.name,
          description: meta?.description,
          npmPackage: meta?.npmPackage ?? '',
          readme: meta?.readme ?? '',
          stars: meta?.stars,
        }),
      })

      const data = await res.json()

      if (res.status === 409) {
        showToast('This server is already in our registry.', 'error')
        return
      }
      if (!res.ok) {
        showToast(data.error ?? 'Failed to submit. Please try again.', 'error')
        return
      }

      setSubmitted(true)
      showToast('Your server is under review!', 'success')
    } catch {
      showToast('Connection failed. Check your internet and try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <span className="text-6xl mb-6 block">✅</span>
          <h1 className="font-mono text-2xl font-bold text-text-primary mb-4">
            Server Submitted!
          </h1>
          <p className="text-text-secondary mb-8">
            Your MCP server is now in our review queue. We&apos;ll verify it and add it to the marketplace shortly.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-background rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Browse Marketplace
          </Link>
        </div>
        <ToastContainer />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚡</span>
            <Link href="/" className="font-mono font-bold text-xl text-text-primary">
              SkillForge
            </Link>
          </div>
          <nav className="flex items-center gap-6">
            <a href="/" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Browse</a>
            <a href="/submit" className="text-sm font-medium text-primary">Submit Server</a>
          </nav>
        </div>
      </header>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <span className="text-4xl mb-4 block">📦</span>
          <h1 className="font-mono text-3xl font-bold text-text-primary mb-3">
            Submit Your Server
          </h1>
          <p className="text-text-secondary">
            Share your MCP server with the community. Paste a GitHub repo URL and we&apos;ll auto-fill the details.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="github-url" className="block text-sm font-medium text-text-primary mb-2">
              GitHub Repository URL
            </label>
            <input
              type="url"
              id="github-url"
              value={githubUrl}
              onChange={e => {
                setGithubUrl(e.target.value)
                if (debounceTimer.current) clearTimeout(debounceTimer.current)
                debounceTimer.current = setTimeout(() => fetchPreview(e.target.value), 600)
              }}
              placeholder="https://github.com/username/repository"
              className="
                w-full px-4 py-3 rounded-lg
                bg-surface border-2 border-border text-text-primary placeholder-text-secondary
                font-mono text-sm
                focus:outline-none focus:border-primary transition-colors
              "
            />
            <p className="mt-2 text-xs text-text-secondary">
              Paste the full GitHub URL of your MCP server repository
            </p>
          </div>

          {previewLoading && (
            <div className="h-24 rounded-lg border-2 border-dashed border-border bg-surface animate-pulse flex items-center justify-center">
              <span className="text-text-secondary text-sm">Fetching preview...</span>
            </div>
          )}

          {preview && !previewLoading && (
            <div className="rounded-xl border-2 border-border bg-surface overflow-hidden">
              <div className="px-6 py-5 flex items-start gap-4">
                {preview.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={preview.logo} alt={preview.name} className="w-14 h-14 rounded-xl bg-background flex-shrink-0" />
                ) : (
                  <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center text-2xl flex-shrink-0">⚡</div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="font-mono font-semibold text-text-primary truncate">{preview.name || preview.repo}</div>
                  <div className="text-sm text-text-secondary truncate mt-0.5">{preview.owner}/{preview.repo}</div>
                  {preview.description && (
                    <p className="text-sm text-text-secondary mt-2 line-clamp-2">{preview.description}</p>
                  )}
                  {preview.npmPackage && (
                    <div className="mt-2 font-mono text-xs bg-background px-2 py-1 rounded text-primary">
                      npm: {preview.npmPackage}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="bg-surface rounded-xl border border-border p-6">
            <h3 className="font-mono font-semibold text-text-primary mb-4">What happens next?</h3>
            <ol className="space-y-3 text-sm text-text-secondary">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-medium">1</span>
                We&apos;ll fetch your repository metadata from GitHub
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-medium">2</span>
                Our team will review the server for quality and security
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-medium">3</span>
                Once approved, it&apos;ll appear in the marketplace for everyone to discover
              </li>
            </ol>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`
              w-full py-4 rounded-lg font-semibold text-sm
              transition-all duration-100 flex items-center justify-center gap-2
              ${loading
                ? 'bg-surface border border-border text-text-secondary cursor-not-allowed'
                : 'bg-primary text-background hover:bg-primary/90 hover:scale-[1.02]'
              }
            `}
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Fetching metadata...
              </>
            ) : (
              'Submit Server'
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-text-secondary">
            Need help? Check out the{' '}
            <a href="https://modelcontextprotocol.io" className="text-primary hover:underline">
              MCP documentation
            </a>
          </p>
        </div>
      </div>

      <ToastContainer />
    </main>
  )
}

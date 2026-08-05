'use client'

import { useState, useMemo, useEffect } from 'react'
import SearchBar from '@/components/SearchBar'
import CategoryChips from '@/components/CategoryChips'
import SortDropdown from '@/components/SortDropdown'
import ServerCard, { ServerCardSkeleton } from '@/components/ServerCard'
import ToastContainer from '@/components/Toast'
import { Server, Category } from '@/lib/data'

export default function HomePage() {
  const [servers, setServers] = useState<Server[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category>('All')
  const [sort, setSort] = useState('trending')

  // Load registry (seeds + community submissions) from the API
  useEffect(() => {
    fetch('/api/servers')
      .then(r => r.json())
      .then(data => setServers(data.servers ?? []))
      .catch(() => setServers([]))
      .finally(() => setLoading(false))
  }, [])

  const filteredServers = useMemo(() => {
    let list = [...servers]

    // Filter by search
    if (search.trim()) {
      const query = search.toLowerCase()
      list = list.filter(
        s =>
          s.name.toLowerCase().includes(query) ||
          s.description.toLowerCase().includes(query)
      )
    }

    // Filter by category
    if (category !== 'All') {
      list = list.filter(s => s.category === category)
    }

    // Sort
    switch (sort) {
      case 'recent':
        list.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
        break
      case 'installed':
        list.sort((a, b) => b.installCount - a.installCount)
        break
      case 'rated':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'trending':
      default:
        list.sort((a, b) => b.stars - a.stars)
    }

    return list
  }, [servers, search, category, sort])

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚡</span>
            <h1 className="font-mono font-bold text-xl text-text-primary">
              SkillForge
            </h1>
          </div>
          <nav className="flex items-center gap-6">
            <a href="/" className="text-sm font-medium text-primary">Browse</a>
            <a href="/submit" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              Submit Server
            </a>
            <a
              href="https://github.com/fuleinist/skillforge"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 px-6 text-center border-b border-border">
        <h2 className="font-mono text-4xl font-bold text-text-primary mb-4">
          MCP Server Marketplace
        </h2>
        <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto">
          Discover, install, and share MCP servers. The npm for AI agent skills.
        </p>
        <SearchBar value={search} onChange={setSearch} placeholder="Search MCP servers..." />
      </section>

      {/* Filters & Grid */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <CategoryChips selected={category} onSelect={setCategory} />
          <SortDropdown value={sort} onChange={setSort} />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <ServerCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredServers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
            {filteredServers.map(server => (
              <ServerCard key={server.id} server={server} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <span className="text-4xl mb-4 block">🔍</span>
            <h3 className="font-mono text-xl text-text-primary mb-2">No servers found</h3>
            <p className="text-text-secondary mb-6">
              {search ? `No servers match "${search}"` : 'No servers in this category yet.'}
            </p>
            <a
              href="/submit"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-background rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
            >
              Be the first to add one!
            </a>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">
          <p className="text-text-secondary text-sm">
            Built with ⚡ by{' '}
            <a href="https://github.com/fuleinist" className="text-primary hover:underline">
              fuleinist
            </a>
            {' '}&middot; MCP servers are awesome
          </p>
        </div>
      </footer>

      <ToastContainer />
    </main>
  )
}

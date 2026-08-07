'use client'

import { useState } from 'react'

interface InstallStep {
  label: string
  command?: string
  description: string
}

interface InstallGuideProps {
  packageName: string
  slug: string
}

const steps: InstallStep[] = [
  {
    label: 'npx',
    command: 'npx @skillforge/{slug}',
    description: 'Run directly with npx — no install needed.',
  },
  {
    label: 'npm global',
    command: 'npm install -g @skillforge/{slug}',
    description: 'Install globally and use from any project.',
  },
  {
    label: 'Claude Desktop',
    command: 'claude mcp add @skillforge/{slug}',
    description: 'Add as an MCP server in Claude Desktop config.',
  },
]

export default function InstallGuide({ packageName, slug }: InstallGuideProps) {
  const [expanded, setExpanded] = useState(false)
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)

  const handleCopy = (cmd: string, idx: number) => {
    const finalCmd = cmd.replace('{slug}', slug)
    navigator.clipboard.writeText(finalCmd).then(() => {
      setCopiedIdx(idx)
      setTimeout(() => setCopiedIdx(null), 2000)
    })
  }

  return (
    <div className="bg-background rounded-lg border border-border overflow-hidden">
      {/* Default: show primary install */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-text-secondary font-medium">Quick Install</span>
          <code className="text-xs font-mono text-primary">{packageName}</code>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <code className="flex-1 text-sm font-mono text-text-primary bg-surface px-3 py-2 rounded border border-border">
            npx {packageName}
          </code>
          <button
            onClick={() => handleCopy(`npx ${packageName}`, -1)}
            className="px-3 py-2 bg-surface border border-border rounded text-sm hover:border-primary/50 transition-colors shrink-0"
          >
            {copiedIdx === -1 ? (
              <span className="text-success">✓</span>
            ) : (
              <svg className="w-4 h-4 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Expand toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-2 border-t border-border text-xs text-text-secondary hover:text-text-primary transition-colors flex items-center justify-center gap-1"
      >
        {expanded ? 'Less install options' : 'More install options'}
        <svg
          className={`w-3 h-3 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Expanded options */}
      {expanded && (
        <div className="border-t border-border divide-y divide-border">
          {steps.map((step, i) => {
            const cmd = (step.command ?? '').replace('{slug}', slug)
            return (
              <div key={i} className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-primary">{step.label}</span>
                </div>
                <p className="text-xs text-text-secondary mb-2">{step.description}</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-xs font-mono text-text-primary bg-surface px-3 py-1.5 rounded border border-border overflow-x-auto">
                    {cmd}
                  </code>
                  <button
                    onClick={() => handleCopy(cmd, i)}
                    className="px-2 py-1.5 bg-surface border border-border rounded text-xs hover:border-primary/50 transition-colors shrink-0"
                  >
                    {copiedIdx === i ? (
                      <span className="text-success">✓</span>
                    ) : (
                      <svg className="w-3.5 h-3.5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

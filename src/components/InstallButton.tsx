'use client'

import { useState } from 'react'
import { showToast } from './Toast'

interface InstallButtonProps {
  packageName: string
}

export default function InstallButton({ packageName }: InstallButtonProps) {
  const [copied, setCopied] = useState(false)

  const installCommand = `npx @skillforge/${packageName}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCommand)
      setCopied(true)
      showToast(`Copied! Run: ${installCommand}`, 'success')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast('Failed to copy to clipboard', 'error')
    }
  }

  return (
    <button
      onClick={handleCopy}
      className={`
        px-6 py-3 rounded-lg font-mono font-semibold text-sm
        transition-all duration-100 flex items-center gap-2
        ${copied
          ? 'bg-success text-background'
          : 'bg-primary text-background hover:bg-primary/90 hover:scale-105'
        }
      `}
    >
      {copied ? (
        <>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Copied!
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Install
        </>
      )}
    </button>
  )
}

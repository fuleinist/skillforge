'use client'

import React from 'react'

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  const regex = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))/g
  let last = 0
  let i = 0
  let m: RegExpExecArray | null
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index))
    const token = m[0]
    if (token.startsWith('`')) {
      nodes.push(
        <code key={`${keyPrefix}-i${i++}`} className="px-1.5 py-0.5 rounded bg-background border border-border font-mono text-[13px] text-primary">
          {token.slice(1, -1)}
        </code>
      )
    } else if (token.startsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}-i${i++}`} className="font-semibold text-text-primary">
          {token.slice(2, -2)}
        </strong>
      )
    } else {
      const mm = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (mm) {
        nodes.push(
          <a key={`${keyPrefix}-i${i++}`} href={mm[2]} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            {mm[1]}
          </a>
        )
      } else {
        nodes.push(token)
      }
    }
    last = m.index + token.length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

export default function Markdown({ content }: { content: string }) {
  const lines = content.split('\n')
  const blocks: React.ReactNode[] = []
  let i = 0
  let key = 0

  while (i < lines.length) {
    const line = lines[i]

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim()
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        code.push(lines[i])
        i++
      }
      i++ // closing fence
      blocks.push(
        <div key={key++} className="my-4">
          {lang && <p className="text-xs text-text-secondary font-mono mb-1">{lang}</p>}
          <pre className="bg-background border border-border rounded-lg p-4 overflow-x-auto">
            <code className="font-mono text-[13px] text-text-primary leading-relaxed">{code.join('\n')}</code>
          </pre>
        </div>
      )
      continue
    }

    // Headings
    const h = line.match(/^(#{1,3})\s+(.*)/)
    if (h) {
      const level = h[1].length
      const text = renderInline(h[2], `h${key}`)
      if (level === 1) blocks.push(<h2 key={key++} className="text-xl font-semibold text-text-primary mt-6 mb-3 font-mono">{text}</h2>)
      else if (level === 2) blocks.push(<h3 key={key++} className="text-lg font-semibold text-text-primary mt-5 mb-2 font-mono">{text}</h3>)
      else blocks.push(<h4 key={key++} className="text-base font-semibold text-text-primary mt-4 mb-2">{text}</h4>)
      i++
      continue
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''))
        i++
      }
      blocks.push(
        <ul key={key++} className="my-3 space-y-1.5">
          {items.map((item, j) => (
            <li key={j} className="flex gap-2 text-text-secondary leading-relaxed">
              <span className="text-primary font-mono shrink-0">▸</span>
              <span>{renderInline(item, `li${key}-${j}`)}</span>
            </li>
          ))}
        </ul>
      )
      continue
    }

    // Blank line
    if (line.trim() === '') {
      i++
      continue
    }

    // Paragraph: collect until blank line or block start
    const para: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !/^#{1,3}\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i])
    ) {
      para.push(lines[i])
      i++
    }
    blocks.push(
      <p key={key++} className="my-3 text-text-secondary leading-relaxed">
        {renderInline(para.join(' '), `p${key}`)}
      </p>
    )
  }

  return <div className="max-w-none text-sm">{blocks}</div>
}

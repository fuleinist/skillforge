import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SkillForge — MCP Server Marketplace',
  description: 'Discover, install, and share MCP servers. The npm for AI agent skills.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-text-primary antialiased">
        {children}
      </body>
    </html>
  )
}

'use client'

import { NextResponse } from 'next/server'

// In-memory store for demo (would be a database in production)
const submittedServers: Array<{
  id: string
  slug: string
  name: string
  description: string
  category: string
  githubUrl: string
  npmPackage: string
  stars: number
  installCount: number
  rating: number
  readme: string
  versions: Array<{ version: string; changelog: string; releasedAt: string }>
  submittedBy: string
  submittedAt: string
  approvedAt: string | null
}> = []

export async function GET() {
  const approved = submittedServers.filter(s => s.approvedAt !== null)
  return NextResponse.json(approved)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { githubUrl, owner, repo, name, description, npmPackage, readme } = body

    if (!githubUrl || !owner || !repo) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const server = {
      id: String(Date.now()),
      slug: name?.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || `server-${Date.now()}`,
      name: name || `${owner}/${repo}`,
      description: description || '',
      category: 'Custom',
      githubUrl,
      npmPackage: npmPackage || '',
      stars: 0,
      installCount: 0,
      rating: 0,
      readme: readme || '',
      versions: [{ version: '1.0.0', changelog: 'Initial release', releasedAt: new Date().toISOString().split('T')[0] }],
      submittedBy: owner,
      submittedAt: new Date().toISOString().split('T')[0],
      approvedAt: null,
    }

    submittedServers.push(server)
    return NextResponse.json({ success: true, server })
  } catch (error) {
    console.error('Failed to submit server:', error)
    return NextResponse.json(
      { error: 'Failed to submit server' },
      { status: 500 }
    )
  }
}

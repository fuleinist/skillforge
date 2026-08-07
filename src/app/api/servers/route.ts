import { NextRequest, NextResponse } from 'next/server'
import { listServers, addServer, findByGithubUrl } from '@/lib/store'
import { fetchGitHubMeta } from '@/lib/github'
import { Server } from '@/lib/data'

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams
  const sortParam = params.get('sort')
  const sort =
    sortParam === 'newest' || sortParam === 'installed' || sortParam === 'rated' || sortParam === 'trending'
      ? sortParam
      : undefined

  const servers = await listServers({
    search: params.get('search') ?? undefined,
    category: params.get('category') ?? undefined,
    sort,
  })

  return NextResponse.json({ servers })
}

interface SubmitBody {
  githubUrl?: string
  owner?: string
  repo?: string
  name?: string
  description?: string
  category?: string
  npmPackage?: string
  readme?: string
  stars?: number
}

export async function POST(req: NextRequest) {
  let body: SubmitBody
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  // Accept githubUrl directly, or owner/repo pair (from /api/discover flow)
  const githubUrl =
    body.githubUrl ??
    (body.owner && body.repo ? `https://github.com/${body.owner}/${body.repo}` : undefined)

  if (!githubUrl || !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+/.test(githubUrl)) {
    return NextResponse.json(
      { error: 'A valid GitHub repository URL is required' },
      { status: 400 }
    )
  }

  const existing = await findByGithubUrl(githubUrl)
  if (existing) {
    return NextResponse.json(
      { error: 'This server is already in our registry.', slug: existing.slug },
      { status: 409 }
    )
  }

  // Prefer metadata already fetched client-side via /api/discover;
  // fall back to a server-side GitHub fetch for minimal submissions.
  let meta: { name: string; description: string; stars: number } | null = null
  if (!body.name && !body.description) {
    try {
      meta = await fetchGitHubMeta(githubUrl)
    } catch {
      // GitHub unreachable or repo invalid — accept with fallback metadata
    }
  }

  const repoName = githubUrl.split('/').filter(Boolean).pop() ?? 'server'
  const slug = repoName.toLowerCase().replace(/[^a-z0-9-]/g, '-')
  const now = new Date().toISOString()

  const server: Server = {
    id: `sub-${Date.now()}`,
    slug,
    name: body.name ?? meta?.name ?? repoName,
    description:
      body.description ??
      meta?.description ??
      'Community-submitted MCP server (pending review).',
    category: body.category ?? 'Custom',
    githubUrl,
    npmPackage: body.npmPackage ?? '',
    stars: body.stars ?? meta?.stars ?? 0,
    installCount: 0,
    rating: 0,
    readme: body.readme || 'README pending review.',
    versions: [],
    reviews: [],
    submittedBy: body.owner ?? 'anonymous',
    submittedAt: now,
    approvedAt: '', // empty = pending approval (v1: manual approval)
  }

  await addServer(server)
  return NextResponse.json({ server, message: 'Your server is under review!' }, { status: 201 })
}

import { NextRequest, NextResponse } from 'next/server'
import { fetchGitHubMeta, GitHubFetchError } from '@/lib/github'

// Proxy GitHub metadata fetch (spec F4). Runs server-side to avoid CORS.
export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get('url')
  if (!url) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 })
  }

  try {
    const meta = await fetchGitHubMeta(url)
    return NextResponse.json(meta)
  } catch (err) {
    if (err instanceof GitHubFetchError) {
      return NextResponse.json({ error: err.message }, { status: err.status })
    }
    return NextResponse.json(
      { error: 'Connection failed. Check your internet and try again.' },
      { status: 502 }
    )
  }
}

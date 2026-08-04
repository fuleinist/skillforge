import { NextResponse } from 'next/server'
import { Octokit } from '@octokit/rest'

// Route hits live GitHub API — never statically prerender
export const dynamic = 'force-dynamic'

const octokit = new Octokit()

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const owner = searchParams.get('owner')
  const repo = searchParams.get('repo')

  if (!owner || !repo) {
    return NextResponse.json(
      { error: 'Missing owner or repo parameter' },
      { status: 400 }
    )
  }

  try {
    // Fetch repo metadata
    const { data: repoData } = await octokit.repos.get({ owner, repo })

    // Fetch README
    let readme = ''
    try {
      const { data: readmeData } = await octokit.repos.getReadme({ owner, repo })
      readme = Buffer.from(readmeData.content, 'base64').toString('utf-8').slice(0, 500)
    } catch {
      // README not found, skip
    }

    // Fetch package.json from root
    let npmPackage = ''
    let description = repoData.description || ''

    try {
      const { data: pkgData } = await octokit.repos.getContent({ owner, repo, path: 'package.json' })
      if ('content' in pkgData) {
        const pkgContent = Buffer.from(pkgData.content, 'base64').toString('utf-8')
        try {
          const pkg = JSON.parse(pkgContent)
          npmPackage = pkg.name || ''
          description = pkg.description || description
        } catch {
          // Invalid JSON, skip
        }
      }
    } catch {
      // package.json not found, skip
    }

    return NextResponse.json({
      name: repoData.name,
      fullName: repoData.full_name,
      description,
      stars: repoData.stargazers_count,
      npmPackage,
      readme,
      url: repoData.html_url,
      owner: repoData.owner?.login,
      topics: repoData.topics || [],
    })
  } catch (error) {
    console.error('GitHub API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch repository data' },
      { status: 500 }
    )
  }
}

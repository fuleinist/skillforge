// Shared GitHub metadata fetch — used by /api/github proxy and submission flow.
export interface GitHubMeta {
  name: string
  fullName: string
  description: string
  stars: number
  language: string | null
  updatedAt: string
  homepage: string | null
}

export class GitHubFetchError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message)
  }
}

export async function fetchGitHubMeta(url: string): Promise<GitHubMeta> {
  const match = url.match(/github\.com\/([\w.-]+)\/([\w.-]+)/)
  if (!match) {
    throw new GitHubFetchError(
      'Could not fetch repository. Check the URL and try again.',
      400
    )
  }

  const [, owner, repo] = match
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'skillforge-marketplace',
      ...(process.env.GITHUB_TOKEN
        ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        : {}),
    },
    cache: 'no-store',
  })

  if (res.status === 403 || res.status === 429) {
    throw new GitHubFetchError(
      'GitHub rate limit hit. Please wait a moment and try again.',
      429
    )
  }
  if (!res.ok) {
    throw new GitHubFetchError(
      'Could not fetch repository. Check the URL and try again.',
      res.status
    )
  }

  const data = await res.json()
  return {
    name: data.name,
    fullName: data.full_name,
    description: data.description ?? '',
    stars: data.stargazers_count ?? 0,
    language: data.language ?? null,
    updatedAt: data.updated_at,
    homepage: data.homepage ?? null,
  }
}

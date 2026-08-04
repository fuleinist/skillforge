import { promises as fs } from 'fs'
import path from 'path'
import { SEED_SERVERS, Server } from './data'

// v1 persistence: JSON file alongside seeds (spec allows "simple JSON file for v1")
const DATA_DIR = path.join(process.cwd(), 'data')
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json')

async function readSubmissions(): Promise<Server[]> {
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf-8')
    return JSON.parse(raw) as Server[]
  } catch {
    return []
  }
}

async function writeSubmissions(servers: Server[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(servers, null, 2), 'utf-8')
}

function trendScore(s: Server): number {
  const daysSinceSubmit =
    (Date.now() - new Date(s.submittedAt).getTime()) / 86_400_000
  const recency = Math.max(0.2, 1 - daysSinceSubmit / 365)
  return s.installCount * recency
}

export async function allServers(): Promise<Server[]> {
  const submissions = await readSubmissions()
  return [...SEED_SERVERS, ...submissions]
}

export interface ListOptions {
  search?: string
  category?: string
  sort?: 'trending' | 'newest' | 'installed' | 'rated'
}

export async function listServers(opts: ListOptions = {}): Promise<Server[]> {
  let servers = await allServers()

  if (opts.category && opts.category !== 'All') {
    servers = servers.filter(s => s.category === opts.category)
  }

  if (opts.search) {
    const q = opts.search.toLowerCase()
    servers = servers.filter(
      s =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    )
  }

  switch (opts.sort) {
    case 'newest':
      servers.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
      break
    case 'installed':
      servers.sort((a, b) => b.installCount - a.installCount)
      break
    case 'rated':
      servers.sort((a, b) => b.rating - a.rating)
      break
    case 'trending':
    default:
      // v1 trending heuristic: installs weighted by submission recency
      servers.sort((a, b) => trendScore(b) - trendScore(a))
      break
  }

  return servers
}

export async function getServer(slug: string): Promise<Server | undefined> {
  const servers = await allServers()
  return servers.find(s => s.slug === slug)
}

export async function addServer(server: Server): Promise<Server> {
  const submissions = await readSubmissions()
  submissions.push(server)
  await writeSubmissions(submissions)
  return server
}

// Compare repos by owner/repo pair — seed URLs may point into monorepo subpaths
function repoKey(url: string): string | null {
  const m = url.match(/github\.com\/([\w.-]+)\/([\w.-]+)/)
  return m ? `${m[1]}/${m[2]}`.toLowerCase() : null
}

export async function findByGithubUrl(githubUrl: string): Promise<Server | undefined> {
  const key = repoKey(githubUrl)
  if (!key) return undefined
  const servers = await allServers()
  return servers.find(s => repoKey(s.githubUrl) === key)
}

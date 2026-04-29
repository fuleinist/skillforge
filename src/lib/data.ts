export interface Server {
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
  versions: Version[]
  submittedBy: string
  submittedAt: string
  approvedAt: string
}

export interface Version {
  version: string
  changelog: string
  releasedAt: string
}

export const CATEGORIES = ['All', 'Code', 'Data', 'DevOps', 'AI', 'Custom'] as const
export type Category = typeof CATEGORIES[number]

export const SEED_SERVERS: Server[] = [
  {
    id: '1',
    slug: 'filesystem',
    name: '@modelcontextprotocol/server-filesystem',
    description: 'File system operations for AI agents — read, write, list, search files with configurable permissions.',
    category: 'Code',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem',
    npmPackage: '@modelcontextprotocol/server-filesystem',
    stars: 12400,
    installCount: 89340,
    rating: 4.8,
    readme: 'A Model Context Protocol server that provides file system access capabilities to AI assistants.',
    versions: [
      { version: '0.3.0', changelog: 'Added recursive directory operations', releasedAt: '2026-04-01' },
      { version: '0.2.0', changelog: 'Security improvements and bug fixes', releasedAt: '2026-03-15' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-03-01',
    approvedAt: '2026-03-01',
  },
  {
    id: '2',
    slug: 'github',
    name: '@modelcontextprotocol/server-github',
    description: 'GitHub API integration — manage repos, issues, PRs, and code directly from your AI assistant.',
    category: 'Code',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/github',
    npmPackage: '@modelcontextprotocol/server-github',
    stars: 8900,
    installCount: 67200,
    rating: 4.6,
    readme: 'MCP server for GitHub API integration with full repository, issue, and pull request management.',
    versions: [
      { version: '0.2.0', changelog: 'Added PR review comments support', releasedAt: '2026-04-10' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-03-01',
    approvedAt: '2026-03-01',
  },
  {
    id: '3',
    slug: 'brave-search',
    name: '@modelcontextprotocol/server-brave-search',
    description: 'Web search powered by Brave Search API — get real-time web results without leaving your AI workflow.',
    category: 'AI',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search',
    npmPackage: '@modelcontextprotocol/server-brave-search',
    stars: 5600,
    installCount: 45100,
    rating: 4.5,
    readme: 'MCP server that enables web search via Brave Search API with privacy-focused results.',
    versions: [
      { version: '0.1.5', changelog: 'Performance improvements', releasedAt: '2026-03-20' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-03-01',
    approvedAt: '2026-03-01',
  },
  {
    id: '4',
    slug: 'slack',
    name: '@modelcontextprotocol/server-slack',
    description: 'Slack integration for sending messages, managing channels, and reacting to events.',
    category: 'DevOps',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/slack',
    npmPackage: '@modelcontextprotocol/server-slack',
    stars: 3200,
    installCount: 23400,
    rating: 4.3,
    readme: 'MCP server enabling Slack API interactions including messaging, channel management, and reactions.',
    versions: [
      { version: '0.2.1', changelog: 'Added thread support', releasedAt: '2026-04-05' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-03-05',
    approvedAt: '2026-03-05',
  },
  {
    id: '5',
    slug: 'postgres',
    name: '@modelcontextprotocol/server-postgres',
    description: 'PostgreSQL database operations — query, insert, update with SQL and transaction support.',
    category: 'Data',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/postgres',
    npmPackage: '@modelcontextprotocol/server-postgres',
    stars: 4100,
    installCount: 31200,
    rating: 4.7,
    readme: 'MCP server for PostgreSQL database operations with prepared statements and transaction support.',
    versions: [
      { version: '0.3.0', changelog: 'Added transaction support and connection pooling', releasedAt: '2026-04-12' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-03-10',
    approvedAt: '2026-03-10',
  },
  {
    id: '6',
    slug: 'everything',
    name: '@modelcontextprotocol/server-everything',
    description: 'Multi-tool aggregator combining filesystem, memory, and utilities in one comprehensive server.',
    category: 'Custom',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/everything',
    npmPackage: '@modelcontextprotocol/server-everything',
    stars: 7800,
    installCount: 56700,
    rating: 4.4,
    readme: 'An all-in-one MCP server combining the most popular tools for AI assistants.',
    versions: [
      { version: '0.4.0', changelog: 'Major refactor with new utilities', releasedAt: '2026-04-15' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-03-01',
    approvedAt: '2026-03-01',
  },
  {
    id: '7',
    slug: 'memory',
    name: '@modelcontextprotocol/server-memory',
    description: 'Persistent key-value storage for AI conversations — remember context across sessions.',
    category: 'Custom',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/memory',
    npmPackage: '@modelcontextprotocol/server-memory',
    stars: 4500,
    installCount: 38900,
    rating: 4.2,
    readme: 'MCP server providing persistent memory storage for maintaining context across AI sessions.',
    versions: [
      { version: '0.2.0', changelog: 'Added search functionality', releasedAt: '2026-03-28' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-03-15',
    approvedAt: '2026-03-15',
  },
  {
    id: '8',
    slug: 'sentry',
    name: '@modelcontextprotocol/server-sentry',
    description: 'Sentry integration for error tracking, performance monitoring, and issue management.',
    category: 'DevOps',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/sentry',
    npmPackage: '@modelcontextprotocol/server-sentry',
    stars: 1800,
    installCount: 12300,
    rating: 4.1,
    readme: 'MCP server for Sentry API integration with error tracking and performance monitoring.',
    versions: [
      { version: '0.1.0', changelog: 'Initial release', releasedAt: '2026-02-01' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-04-01',
    approvedAt: '2026-04-01',
  },
  {
    id: '9',
    slug: 'fetch',
    name: '@modelcontextprotocol/server-fetch',
    description: 'HTTP fetch capabilities for AI agents — make web requests, download content, API calls.',
    category: 'AI',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/fetch',
    npmPackage: '@modelcontextprotocol/server-fetch',
    stars: 2300,
    installCount: 19800,
    rating: 4.5,
    readme: 'MCP server enabling HTTP fetch operations for AI assistants with request/response handling.',
    versions: [
      { version: '0.2.0', changelog: 'Added response streaming support', releasedAt: '2026-04-08' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-03-20',
    approvedAt: '2026-03-20',
  },
  {
    id: '10',
    slug: 'aws-kb-retrieval',
    name: '@modelcontextprotocol/server-aws-kb-retrieval',
    description: 'Amazon Bedrock Knowledge Base integration — query your documents and knowledge bases.',
    category: 'AI',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/aws-kb-retrieval',
    npmPackage: '@modelcontextprotocol/server-aws-kb-retrieval',
    stars: 1200,
    installCount: 8900,
    rating: 4.0,
    readme: 'MCP server for Amazon Bedrock Knowledge Base retrieval with semantic search capabilities.',
    versions: [
      { version: '0.1.0', changelog: 'Initial release', releasedAt: '2026-03-01' },
    ],
    submittedBy: 'modelcontextprotocol',
    submittedAt: '2026-04-10',
    approvedAt: '2026-04-10',
  },
]

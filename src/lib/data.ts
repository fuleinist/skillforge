export interface Review {
  id: string
  author: string
  rating: number
  comment: string
  date: string
}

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
  reviews: Review[]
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
    reviews: [
      { id: 'r1', author: 'devops42', rating: 5, comment: 'Essential for any MCP setup. Works flawlessly with our Claude Desktop config.', date: '2026-04-15' },
      { id: 'r2', author: 'sarah-codes', rating: 4, comment: 'Great server, would love recursive directory search in the next release.', date: '2026-04-10' },
      { id: 'r3', author: 'ai-builder', rating: 5, comment: 'Saved us hours of work. The permission system is well-designed.', date: '2026-03-28' },
    ],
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
    reviews: [
      { id: 'r4', author: 'gh-maintainer', rating: 5, comment: 'Best GitHub MCP server out there. PR review comments support is excellent.', date: '2026-04-20' },
      { id: 'r5', author: 'code-reviewer', rating: 4, comment: 'Solid integration. Sometimes rate-limited on large repos.', date: '2026-04-12' },
    ],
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
    reviews: [
      { id: 'r6', author: 'search-guru', rating: 5, comment: 'Privacy-focused search that actually works. Replaces our Brave API setup.', date: '2026-04-18' },
    ],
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
    reviews: [
      { id: 'r7', author: 'slack-dev', rating: 4, comment: 'Thread support is great. Wish it had more webhook events.', date: '2026-04-22' },
    ],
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
    reviews: [
      { id: 'r8', author: 'db-admin', rating: 5, comment: 'Transaction support is a game changer for our workflows.', date: '2026-04-25' },
      { id: 'r9', author: 'sql-ninja', rating: 5, comment: 'Prepared statements done right. No injection worries.', date: '2026-04-18' },
    ],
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
    reviews: [
      { id: 'r10', author: 'fullstack-dev', rating: 4, comment: 'One server for everything. Convenient but a bit heavy.', date: '2026-04-28' },
    ],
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
    reviews: [
      { id: 'r11', author: 'memory-researcher', rating: 4, comment: 'Cross-session memory works well. Search could be faster.', date: '2026-04-30' },
    ],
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
    reviews: [
      { id: 'r12', author: 'sentry-fan', rating: 4, comment: 'Error tracking integration is solid. Performance monitoring needs work.', date: '2026-05-02' },
    ],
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
    reviews: [
      { id: 'r13', author: 'fetch-pro', rating: 5, comment: 'Streaming support is excellent. Perfect for large API responses.', date: '2026-05-05' },
    ],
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
    reviews: [
      { id: 'r14', author: 'aws-architect', rating: 4, comment: 'Bedrock KB integration works. Would love multi-language support.', date: '2026-05-08' },
    ],
  },
]

# SkillForge — SPEC.md

## 1. Concept & Vision

SkillForge is the **npm for AI agent skills** — a marketplace and registry where developers discover, install, and share MCP (Model Context Protocol) servers. It solves the MCP ecosystem's discovery problem: no central hub, no easy install, no way to know what's good. SkillForge makes finding and adding agent capabilities as frictionless as `npm install`.

The aesthetic is **developer-terminal meets modern SaaS** — dark theme with syntax-highlighted code snippets, fast interactions, and the confidence of a well-documented CLI tool.

## 2. Design Language

### Aesthetic Direction
Terminal-meets-marketplace: a dark IDE-style interface with monospace accents, syntax highlighting for code blocks, and the precision of a developer tool. Not another generic SaaS dashboard — this feels like a tool built *by* developers *for* developers.

### Color Palette
- **Background**: `#0d1117` (GitHub dark)
- **Surface**: `#161b22` (elevated cards)
- **Border**: `#30363d` (subtle dividers)
- **Primary**: `#58a6ff` (links, CTAs)
- **Success**: `#3fb950` (installs, verified)
- **Warning**: `#d29922` (deprecated, caution)
- **Danger**: `#f85149` (errors)
- **Text Primary**: `#e6edf3`
- **Text Secondary**: `#8b949e`
- **Accent Gradient**: `#58a6ff` → `#a371f7` (featured badges, highlights)

### Typography
- **Headings**: `JetBrains Mono`, monospace
- **Body**: `Inter`, system-ui fallback
- **Code**: `Fira Code`, monospace
- **Scale**: 14px base, 1.5 line-height

### Motion Philosophy
- Instant micro-feedback: hover states 100ms ease-out
- Card reveals: opacity + translateY(8px), 200ms ease-out
- Skeleton loaders for async content (pulsing `#21262d` → `#161b22`)
- Install progress: animated gradient sweep left-to-right

## 3. Layout & Structure

### Pages

**1. Home / Marketplace**
- Hero with search bar (prominent, centered)
- Category filters (horizontal chips): All, Code, Data, DevOps, AI, Custom
- Server cards grid (3 columns desktop, 1 mobile)
- Sort: Trending, Newest, Most Installed, Top Rated

**2. Server Detail Page**
- Header: name, description, category badge, install count, rating stars
- Tabbed sections: README, Versions, Stats, Reviews
- One-click install button with copy-to-clipboard command
- Metadata sidebar: author, license, last updated, source link

**3. Submit Server Page**
- Form: GitHub URL → auto-fetch metadata → confirm → submit
- Manual entry fallback for non-GitHub sources

**4. User Dashboard** (stretch)
- Installed servers list
- Version update alerts
- Submission history

### Responsive Strategy
- Desktop (1200px+): 3-column grid, full sidebar
- Tablet (768px-1199px): 2-column grid, collapsible sidebar
- Mobile (<768px): 1-column stack, bottom nav

## 4. Features & Interactions

### Core Features

**F1: Browse & Search**
- Full-text search across name, description, tags
- Category filter chips (toggleable)
- Sort options (Trending/Recent/Installed/Rated)
- Empty state: "No servers match your search. Be the first to add one!"

**F2: Server Detail**
- Auto-generate README preview from source
- Show version history
- Display install count (simulated for v1)
- Star rating display (1-5, aggregated)

**F3: One-Click Install**
- Generate install command: `npx @skillforge/<server-name>`
- Copy to clipboard with success toast
- Show "Install guide" expandable section with prerequisites

**F4: Submit Server**
- Input: GitHub repo URL
- Auto-fetch: name, description, readme, stars, last updated
- Validation: check if already exists
- Submit → added to pending queue (v1: manual approval)
- Success: "Your server is under review!"

**F5: Version Management**
- Show available versions from npm/git tags
- Changelog display per version
- Update notification (stretch)

### Interactions

- **Search**: Debounced 300ms, instant results
- **Card hover**: Subtle lift (translateY -2px, shadow increase)
- **Install button**: Click → clipboard + toast "Copied! Run `npx @skillforge/...` to install"
- **Category chips**: Click → toggle active, filter list
- **Submit form**: GitHub URL paste → spinner → auto-populate fields

### Edge Cases
- Invalid GitHub URL: inline error "Could not fetch repository. Check the URL and try again."
- Rate limit: "GitHub rate limit hit. Please wait a moment and try again."
- Duplicate submission: "This server is already in our registry."
- Network error: "Connection failed. Check your internet and try again."

## 5. Component Inventory

### ServerCard
- States: default, hover, loading (skeleton)
- Shows: icon/emoji, name, short desc, install count, rating, category badge
- Hover: lift effect, border highlight

### SearchBar
- States: empty, focused, typing, has-results
- Large, prominent, with search icon
- Clear button when has content

### CategoryChip
- States: inactive, active
- Pill shape, toggle behavior
- Active: filled primary color

### InstallButton
- States: default, hover, copied (success state)
- Primary CTA, prominent placement
- Copied: checkmark icon + "Copied!" text for 2s

### Toast
- Types: success, error, info
- Auto-dismiss 3s
- Slide in from bottom-right

### StarRating
- Read-only display (1-5 filled/empty stars)
- Half-star support for aggregated scores

### SkeletonCard
- Matches ServerCard dimensions
- Pulsing placeholder blocks

### Badge
- Variants: category, version, install-count
- Small pill with icon prefix

## 6. Technical Approach

### Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API routes, serverless functions
- **Database**: SQLite via Turso (or simple JSON file for v1)
- **Auth**: GitHub OAuth (stretch for v1: anonymous browsing, GitHub login for submit)

### Architecture

```
/
├── app/
│   ├── page.tsx           # Home / marketplace
│   ├── servers/[slug]/
│   │   └── page.tsx       # Server detail
│   ├── submit/
│   │   └── page.tsx       # Submit form
│   └── api/
│       ├── servers/       # CRUD for servers
│       └── github/        # GitHub API proxy
├── components/
│   ├── ServerCard.tsx
│   ├── SearchBar.tsx
│   ├── InstallButton.tsx
│   └── ...
├── lib/
│   ├── db.ts              # SQLite setup
│   ├── github.ts          # GitHub API helpers
│   └── seed.ts            # Initial server data
└── SPEC.md
```

### Data Model

**Server**
```typescript
{
  id: string
  slug: string           // URL-safe name
  name: string
  description: string
  category: string
  githubUrl: string
  npmPackage: string
  stars: number
  installCount: number
  rating: number        // 1-5, 0.5 increments
  readme: string
  versions: Version[]
  submittedBy: string
  submittedAt: string
  approvedAt: string
}
```

**Version**
```typescript
{
  version: string
  changelog: string
  releasedAt: string
}
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/servers` | List servers (filter, sort, search) |
| GET | `/api/servers/[slug]` | Get single server |
| POST | `/api/servers` | Submit new server |
| GET | `/api/github?url=` | Proxy GitHub metadata fetch |

### Seed Data (v1)
Pre-populate with 10-15 real MCP servers from GitHub:
- @modelcontextprotocol/server-filesystem
- @modelcontextprotocol/server-github
- @modelcontextprotocol/server-brave-search
- @modelcontextprotocol/server-slack
- etc.

## 7. Acceptance Criteria

- [ ] Home page displays server cards in grid layout
- [ ] Search filters servers by name/description in real-time
- [ ] Category chips toggle filter correctly
- [ ] Sort dropdown changes display order
- [ ] Server detail page shows full info with README rendered
- [ ] Install button copies npm command to clipboard with toast feedback
- [ ] Submit form accepts GitHub URL, fetches metadata, shows confirmation
- [ ] All cards have skeleton loading state
- [ ] Mobile responsive layout works
- [ ] Dark theme consistent throughout
- [ ] No console errors in production build

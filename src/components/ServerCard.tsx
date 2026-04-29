import { Server } from '@/lib/data'

interface ServerCardProps {
  server: Server
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? 'text-warning fill-warning' : 'text-border'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-xs text-text-secondary">{rating.toFixed(1)}</span>
    </div>
  )
}

function CategoryBadge({ category }: { category: string }) {
  const colors: Record<string, string> = {
    Code: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Data: 'bg-green-500/20 text-green-400 border-green-500/30',
    DevOps: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    AI: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    Custom: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  }
  return (
    <span className={`px-2 py-0.5 text-xs font-medium rounded border ${colors[category] || colors.Custom}`}>
      {category}
    </span>
  )
}

export default function ServerCard({ server }: ServerCardProps) {
  return (
    <a
      href={`/servers/${server.slug}`}
      className="group block p-5 bg-surface rounded-xl border border-border hover:border-primary/50 transition-all duration-100 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">⚡</span>
          <CategoryBadge category={server.category} />
        </div>
        <span className="text-xs text-text-secondary">{server.stars.toLocaleString()} ⭐</span>
      </div>
      
      <h3 className="font-mono font-semibold text-sm text-text-primary mb-2 group-hover:text-primary transition-colors line-clamp-1">
        {server.name}
      </h3>
      
      <p className="text-sm text-text-secondary mb-4 line-clamp-2">
        {server.description}
      </p>
      
      <div className="flex items-center justify-between">
        <StarRating rating={server.rating} />
        <span className="text-xs text-text-secondary">
          {server.installCount.toLocaleString()} installs
        </span>
      </div>
    </a>
  )
}

export function ServerCardSkeleton() {
  return (
    <div className="p-5 bg-surface rounded-xl border border-border">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded skeleton" />
          <div className="w-16 h-5 rounded skeleton" />
        </div>
        <div className="w-16 h-4 rounded skeleton" />
      </div>
      <div className="w-3/4 h-5 rounded skeleton mb-2" />
      <div className="w-full h-4 rounded skeleton mb-4" />
      <div className="w-full h-4 rounded skeleton" />
    </div>
  )
}

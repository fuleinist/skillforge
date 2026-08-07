import { Server } from '@/lib/data'
import { StarRating, CategoryBadge } from '@/lib/components'

interface ServerCardProps {
  server: Server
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
    <div className="p-5 bg-surface rounded-xl border border-border animate-pulse">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-skeleton" />
          <div className="w-16 h-5 rounded bg-skeleton" />
        </div>
        <div className="w-16 h-4 rounded bg-skeleton" />
      </div>
      <div className="w-3/4 h-5 rounded bg-skeleton mb-2" />
      <div className="w-full h-4 rounded bg-skeleton mb-4" />
      <div className="w-full h-4 rounded bg-skeleton" />
    </div>
  )
}

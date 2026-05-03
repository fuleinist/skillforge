// Shared UI components for SkillForge

// Star rating display - accepts size variant
export function StarRating({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'w-4 h-4 text-xs',
    md: 'w-4 h-4 text-xs', 
    lg: 'w-5 h-5 text-lg',
  }
  const gap = size === 'lg' ? 'ml-2' : 'ml-1'
  
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <svg
          key={star}
          className={`${sizes[size]} ${star <= rating ? 'text-warning fill-warning' : 'text-border'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className={`${gap} ${size === 'lg' ? 'text-lg' : 'text-xs'} text-text-secondary`}>{rating.toFixed(1)}</span>
    </div>
  )
}

// Category badge - accepts size variant
export function CategoryBadge({ category, size = 'sm' }: { category: string; size?: 'sm' | 'md' | 'lg' }) {
  const colors: Record<string, string> = {
    Code: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Data: 'bg-green-500/20 text-green-400 border-green-500/30',
    DevOps: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    AI: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    Custom: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  }
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
  }
  return (
    <span className={`${sizes[size]} font-medium rounded border ${colors[category] || colors.Custom}`}>
      {category}
    </span>
  )
}
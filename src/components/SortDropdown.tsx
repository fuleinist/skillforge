'use client'

interface SortDropdownProps {
  value: string
  onChange: (value: string) => void
}

const SORT_OPTIONS = [
  { value: 'trending', label: 'Trending' },
  { value: 'recent', label: 'Newest' },
  { value: 'installed', label: 'Most Installed' },
  { value: 'rated', label: 'Top Rated' },
]

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="
          appearance-none pl-4 pr-10 py-2 rounded-lg
          bg-surface border border-border text-text-secondary text-sm
          font-medium cursor-pointer
          focus:outline-none focus:border-primary
          hover:border-text-secondary/50 transition-colors
        "
      >
        {SORT_OPTIONS.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  )
}

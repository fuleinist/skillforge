import { Category, CATEGORIES } from '@/lib/data'

interface CategoryChipsProps {
  selected: Category
  onSelect: (category: Category) => void
}

export default function CategoryChips({ selected, onSelect }: CategoryChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map(category => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`
            px-4 py-2 rounded-full text-sm font-medium transition-all duration-100
            ${selected === category
              ? 'bg-primary text-background'
              : 'bg-surface text-text-secondary border border-border hover:border-primary/50 hover:text-text-primary'
            }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

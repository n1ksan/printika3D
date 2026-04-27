'use client'

interface PortfolioFilterProps {
  categories: readonly string[]
  active: string
  onChange: (cat: string) => void
}

export default function PortfolioFilter({ categories, active, onChange }: PortfolioFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex-shrink-0 ${
            active === cat
              ? 'bg-brand-primary text-white shadow-sm'
              : 'bg-surface-50 border border-surface-200 text-ink-700 hover:border-brand-accent hover:text-brand-primary'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

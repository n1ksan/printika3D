import type { Material } from '@/lib/types'

export default function MaterialCard({ material }: { material: Material }) {
  return (
    <div className="card-base overflow-hidden">
      <div className="h-1.5" style={{ backgroundColor: material.color }} />
      <div className="p-6">
        <div className="flex items-baseline gap-2 mb-1">
          <h3 className="text-2xl font-display font-extrabold text-ink-900">{material.name}</h3>
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-400 mb-3">{material.tagline}</p>
        <p className="text-sm text-ink-700 leading-relaxed">{material.description}</p>
      </div>
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Layers, Package, Sparkles, Paintbrush, type LucideIcon } from 'lucide-react'
import type { Service } from '@/lib/types'

const ICONS: Record<string, LucideIcon> = { Layers, Package, Sparkles, Paintbrush }

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = ICONS[service.icon] ?? Layers

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="card-base p-6 border-t-2 border-brand-accent"
    >
      <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
        <Icon size={24} className="text-brand-accent" />
      </div>
      <h3 className="text-lg font-display font-bold text-ink-900 mb-2">{service.title}</h3>
      <p className="text-sm text-ink-700 leading-relaxed">{service.description}</p>
    </motion.div>
  )
}

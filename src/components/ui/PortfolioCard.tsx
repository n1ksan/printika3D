'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import type { PortfolioItem } from '@/lib/types'

export default function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-card aspect-[4/3] bg-surface-50"
    >
      <Image
        src={item.imageSrc}
        alt={item.imageAlt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <span className="text-xs font-semibold text-brand-light uppercase tracking-wider mb-1">
          {item.category}
        </span>
        <span className="text-sm font-bold text-white">{item.title}</span>
      </div>
    </motion.div>
  )
}

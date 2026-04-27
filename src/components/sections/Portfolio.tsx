'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionTitle from '@/components/ui/SectionTitle'
import PortfolioCard from '@/components/ui/PortfolioCard'
import PortfolioFilter from '@/components/ui/PortfolioFilter'
import { PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES } from '@/lib/constants'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>('Все')

  const filtered =
    activeCategory === 'Все'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter(i => i.category === activeCategory)

  return (
    <section id="portfolio" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle
            title="Наши работы"
            subtitle="Примеры изделий из нашего производства — от прототипов до серийных деталей."
          />
        </motion.div>

        <PortfolioFilter
          categories={PORTFOLIO_CATEGORIES}
          active={activeCategory}
          onChange={setActiveCategory}
        />

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map(item => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

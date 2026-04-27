'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import { STATS } from '@/lib/constants'

const CAPABILITIES = [
  'Точность печати до 0,1 мм',
  'Максимальный размер детали: 300×300×350 мм',
  'Более 20 цветов PLA в наличии',
  'Постобработка: шлифовка, покраска, ацетонирование',
  'Индивидуальная доработка 3D-модели',
  'Доставка по всей России',
]

export default function About() {
  return (
    <section id="about" className="section-padding section-bg-alt">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <SectionTitle
              title="О студии"
              subtitle="Мы работаем с 2021 года и за это время реализовали более 500 проектов — от учебных прототипов до деталей промышленного оборудования."
            />

            <ul className="space-y-3 mb-8">
              {CAPABILITIES.map(cap => (
                <li key={cap} className="flex items-start gap-3 text-sm text-ink-700">
                  <CheckCircle2 size={18} className="text-brand-accent flex-shrink-0 mt-0.5" />
                  {cap}
                </li>
              ))}
            </ul>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map(stat => (
                <div key={stat.label} className="bg-surface-0 rounded-card p-4 text-center border border-surface-200">
                  <div className="text-2xl font-display font-extrabold text-brand-primary">{stat.value}</div>
                  <div className="text-xs text-ink-400 mt-1 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Images grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {[1, 2, 3, 4].map(n => (
              <div key={n} className={`relative rounded-card overflow-hidden ${n === 1 ? 'col-span-2 aspect-video' : 'aspect-square'}`}>
                <Image
                  src={`https://picsum.photos/seed/about${n}/600/400`}
                  alt={`Студия Printika 3D — фото ${n}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import SectionTitle from '@/components/ui/SectionTitle'
import MaterialCard from '@/components/ui/MaterialCard'
import { MATERIALS } from '@/lib/constants'

export default function Materials() {
  return (
    <section id="materials" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle
            title="Материалы"
            subtitle="Подбираем материал под конкретную задачу — функциональность, эстетику или точность."
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MATERIALS.map((material, index) => (
            <motion.div
              key={material.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.1, ease: 'easeOut' }}
            >
              <MaterialCard material={material} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

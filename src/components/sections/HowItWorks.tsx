'use client'

import { motion } from 'framer-motion'
import SectionTitle from '@/components/ui/SectionTitle'
import StepItem from '@/components/ui/StepItem'
import { HOW_IT_WORKS } from '@/lib/constants'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding section-bg-alt">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <SectionTitle
            title="Как мы работаем"
            subtitle="Простой процесс от заявки до готового изделия."
            centered
          />
        </motion.div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {HOW_IT_WORKS.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.12, ease: 'easeOut' }}
            >
              <StepItem step={step} isLast={index === HOW_IT_WORKS.length - 1} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

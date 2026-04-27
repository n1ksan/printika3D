'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, ChevronDown } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Hero() {
  const scrollToPortfolio = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-surface-0"
    >
      {/* Background decoration */}
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
        className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-brand-50 blur-3xl opacity-70 -z-10"
      />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-100 blur-3xl opacity-40 -z-10" />

      <div className="container-max section-padding w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item}>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-brand-accent bg-brand-50 px-3 py-1.5 rounded-full mb-6">
                Студия 3D-печати
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-ink-900 leading-[1.1] mb-6"
            >
              Воплощаем{' '}
              <span className="text-brand-primary">идеи</span>{' '}
              <br className="hidden md:block" />
              в реальность
            </motion.h1>

            <motion.p
              variants={item}
              className="text-lg text-ink-700 leading-relaxed mb-8 max-w-lg"
            >
              Профессиональная 3D-печать на заказ: прототипы, серийные изделия, постобработка.
              Сроки от 1 дня. Материалы PLA, ABS, PETG, фотополимерные смолы.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-4">
              <a
                href="#contact"
                onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-primary gap-2 text-base py-3.5 px-7"
              >
                Заказать печать
                <ArrowRight size={18} />
              </a>
              <a
                href="#portfolio"
                onClick={e => { e.preventDefault(); document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-outline text-base py-3.5 px-7"
              >
                Смотреть работы
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div variants={item} className="flex gap-8 mt-12">
              {[
                { value: '500+', label: 'заказов' },
                { value: '3',    label: 'принтера' },
                { value: '1 день', label: 'мин. срок' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl font-display font-extrabold text-brand-primary">{stat.value}</div>
                  <div className="text-xs text-ink-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-[520px] ml-auto">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 opacity-60" />
              <Image
                src="https://images.unsplash.com/photo-1612815292573-21ea4d6a7ab3?w=900&q=80"
                alt="3D-принтер за работой"
                fill
                className="object-cover rounded-2xl"
                priority
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-card px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
                  <span className="text-brand-accent font-bold text-sm">FDM</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-ink-900">Точность</div>
                  <div className="text-xs text-ink-400">до 0,1 мм</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <button
        onClick={scrollToPortfolio}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-ink-400 hover:text-brand-accent transition-colors"
        aria-label="Прокрутить вниз"
      >
        <span className="text-xs font-medium">Листать</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
    </section>
  )
}

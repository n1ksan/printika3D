'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, Clock, MapPin } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import ContactForm from '@/components/ui/ContactForm'

const CONTACTS = [
  { icon: Phone,  label: 'Телефон',     value: '+7 (999) 123-45-67',   href: 'tel:+79991234567' },
  { icon: Mail,   label: 'Email',        value: 'info@printika.ru',      href: 'mailto:info@printika.ru' },
  { icon: Clock,  label: 'Часы работы', value: 'Пн–Пт: 9:00–18:00',    href: undefined },
  { icon: MapPin, label: 'Адрес',       value: 'Москва, Россия',        href: undefined },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <SectionTitle
              title="Свяжитесь с нами"
              subtitle="Расскажите о вашей задаче — бесплатно рассчитаем стоимость и сроки."
            />

            <ul className="space-y-5">
              {CONTACTS.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-brand-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-400 font-medium mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="text-sm font-semibold text-ink-900 hover:text-brand-accent transition-colors">
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm font-semibold text-ink-900">{value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-brand-50 rounded-card border border-brand-100">
              <p className="text-sm text-ink-700 leading-relaxed">
                <span className="font-semibold text-brand-primary">Быстрый заказ:</span> Загрузите ваш STL-файл через
                форму — мы проверим его и пришлём расчёт стоимости в течение 2 часов.
              </p>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="card-base p-6 md:p-8">
              <h3 className="text-lg font-display font-bold text-ink-900 mb-6">Оставить заявку</h3>
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

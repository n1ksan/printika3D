import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Printika 3D — 3D-печать на заказ',
  description:
    'Профессиональная 3D-печать: прототипы, серийные изделия, постобработка. Материалы PLA, ABS, PETG, смолы. Быстрые сроки, высокое качество.',
  openGraph: {
    title: 'Printika 3D — 3D-печать на заказ',
    description: 'Профессиональная студия 3D-печати. Прототипирование, серийное производство, постобработка.',
    locale: 'ru_RU',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  )
}

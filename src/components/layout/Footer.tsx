import { NAV_LINKS } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-surface-50">
      <div className="container-max px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="font-display font-extrabold text-xl mb-2">
              <span className="text-brand-accent">Printika</span>{' '}
              <span className="text-white">3D</span>
            </div>
            <p className="text-sm text-surface-200 leading-relaxed max-w-xs">
              Профессиональная студия 3D-печати. Воплощаем ваши идеи в реальные изделия с 2021 года.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h3 className="text-sm font-semibold text-surface-200 uppercase tracking-wider mb-4">Навигация</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-surface-200 hover:text-brand-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-sm font-semibold text-surface-200 uppercase tracking-wider mb-4">Контакты</h3>
            <ul className="space-y-2 text-sm text-surface-200">
              <li>
                <a href="tel:+79991234567" className="hover:text-brand-accent transition-colors">
                  +7 (999) 123-45-67
                </a>
              </li>
              <li>
                <a href="mailto:info@printika.ru" className="hover:text-brand-accent transition-colors">
                  info@printika.ru
                </a>
              </li>
              <li>Пн–Пт: 9:00–18:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-xs text-surface-200/60">
          © {new Date().getFullYear()} Printika 3D. Все права защищены.
        </div>
      </div>
    </footer>
  )
}

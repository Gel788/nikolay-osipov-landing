import { useLanguage } from '../contexts/LanguageContext'
import { contactEmail, links } from '../data/content'

export function Footer() {
  const { t } = useLanguage()
  const y = new Date().getFullYear()

  const footerNav = [
    { href: '#bio', label: t.navBio },
    { href: '#mfl', label: t.navLeague },
    { href: '#napeke', label: t.navTournament },
    { href: '#press', label: t.navPress },
    { href: '#contact', label: t.navContact },
  ]

  return (
    <footer className="relative border-t border-white/[0.06] bg-gradient-to-b from-canvas via-canvas-lift to-black/20">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent opacity-70"
        aria-hidden
      />
      <div className="mx-auto max-w-content px-5 py-10 md:px-10 md:py-12">
        <div className="flex flex-col gap-7 md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold text-zinc-100">{t.headerName}</p>
            <p className="mt-3 text-[13px] leading-relaxed text-zinc-500">{t.footerTagline}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <a
                href={links.mfl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-accent-dim transition-colors hover:text-accent"
              >
                mfl.life
                <span aria-hidden>↗</span>
              </a>
              <a
                href={links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-zinc-500 transition-colors hover:text-accent-dim"
              >
                {t.contactTelegramChip}
                <span aria-hidden>↗</span>
              </a>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-zinc-500 transition-colors hover:text-zinc-300"
              >
                {contactEmail}
              </a>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
            {footerNav.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-zinc-200">
                {item.label}
              </a>
            ))}
          </nav>

          <p className="tabular-nums text-[13px] text-zinc-600 md:text-right">© {y}</p>
        </div>

        <div className="relative mt-10 border-t border-white/[0.06] pt-8">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent opacity-80"
            aria-hidden
          />
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600 sm:text-[11px] sm:tracking-[0.22em]">
            <span className="text-zinc-500">{t.footerCreditsPrefix}</span>
            <a
              href={links.flApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footerCreditsAria}
              className="group inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 font-display text-[11px] font-semibold normal-case tracking-tight text-zinc-300 shadow-[0_0_0_1px_rgba(0,0,0,0.2)_inset] transition-all duration-interactive hover:border-accent/40 hover:bg-white/[0.07] hover:text-accent sm:text-[12px]"
            >
              FL App
              <span
                className="text-[10px] text-zinc-500 transition-colors group-hover:text-accent"
                aria-hidden
              >
                ↗
              </span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

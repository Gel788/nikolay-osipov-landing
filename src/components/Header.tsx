import { useEffect, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { links } from '../data/content'
import type { Locale } from '../data/messages'

export function Header() {
  const { locale, setLocale, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const nav = [
    { href: '#bio', label: t.navBio },
    { href: '#mfl', label: t.navLeague },
    { href: '#napeke', label: t.navTournament },
    { href: '#press', label: t.navPress },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const switchLang = (next: Locale) => {
    setLocale(next)
    setOpen(false)
  }

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ease-out ${
        scrolled
          ? 'border-white/[0.08] bg-canvas/82 shadow-[0_12px_48px_-16px_rgba(0,0,0,0.6)] backdrop-blur-2xl'
          : 'border-transparent bg-gradient-to-b from-black/50 via-canvas/40 to-transparent backdrop-blur-xl'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-40'
        }`}
        aria-hidden
      />
      <div className="relative mx-auto flex h-[3.75rem] max-w-content items-center md:h-[4.25rem]">
        <div className="flex w-full items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white md:text-[1.12rem]"
            onClick={() => setOpen(false)}
          >
            {t.headerName}
          </a>
          <nav className="hidden items-center gap-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-zinc-500 lg:gap-8 xl:gap-9 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative rounded-md px-2 py-2.5 text-zinc-500 transition-colors duration-interactive after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-interactive hover:bg-white/[0.06] hover:text-zinc-100 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
            <a
              href={links.mfl}
              target="_blank"
              rel="noopener noreferrer"
              className="normal-case tracking-normal text-zinc-400 transition-colors hover:text-accent-dim"
            >
              mfl.life
            </a>
            <div
              className="flex shrink-0 items-center rounded-full border border-white/[0.12] bg-white/[0.04] p-0.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => switchLang('ru')}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide transition-all ${
                  locale === 'ru'
                    ? 'bg-accent/25 text-zinc-100 shadow-[0_0_20px_-6px_rgba(255,106,19,0.55)]'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
                aria-pressed={locale === 'ru'}
              >
                {t.langRu}
              </button>
              <button
                type="button"
                onClick={() => switchLang('en')}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide transition-all ${
                  locale === 'en'
                    ? 'bg-accent/25 text-zinc-100 shadow-[0_0_20px_-6px_rgba(255,106,19,0.55)]'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
                aria-pressed={locale === 'en'}
              >
                {t.langEn}
              </button>
            </div>
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-accent/22 via-white/[0.08] to-white/[0.04] px-5 py-2.5 normal-case tracking-normal text-zinc-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] transition-all duration-interactive hover:from-accent/32 hover:shadow-glow-sm active:scale-[0.97] motion-reduce:active:scale-100"
            >
              {t.navContact}
            </a>
          </nav>
          <button
            type="button"
            className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-transparent text-zinc-200 transition-colors hover:border-white/[0.08] hover:bg-white/[0.05] md:hidden"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`h-0.5 w-5 rounded-full bg-zinc-200 transition-transform ${open ? 'translate-y-[5px] rotate-45' : ''}`}
            />
            <span className={`h-0.5 w-5 rounded-full bg-zinc-200 transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span
              className={`h-0.5 w-5 rounded-full bg-zinc-200 transition-transform ${open ? '-translate-y-[5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full border-b border-white/[0.08] bg-canvas/95 px-5 py-6 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col text-base text-zinc-200">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-[52px] items-center border-b border-white/[0.06] py-2 transition-colors hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={links.mfl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] items-center border-b border-white/[0.06] text-zinc-500 transition-colors hover:text-accent-dim"
              onClick={() => setOpen(false)}
            >
              mfl.life
            </a>
            <div className="flex gap-2 py-4">
              <button
                type="button"
                onClick={() => switchLang('ru')}
                className={`min-h-12 flex-1 rounded-xl border text-xs font-bold uppercase tracking-wider transition-colors ${
                  locale === 'ru' ? 'border-accent/45 bg-accent/12 text-white' : 'border-white/10 text-zinc-500 hover:border-white/20'
                }`}
              >
                {t.langRu}
              </button>
              <button
                type="button"
                onClick={() => switchLang('en')}
                className={`min-h-12 flex-1 rounded-xl border text-xs font-bold uppercase tracking-wider transition-colors ${
                  locale === 'en' ? 'border-accent/45 bg-accent/12 text-white' : 'border-white/10 text-zinc-500 hover:border-white/20'
                }`}
              >
                {t.langEn}
              </button>
            </div>
            <a
              href="#contact"
              className="flex min-h-[52px] items-center font-semibold text-accent transition-colors hover:text-accent-dim"
              onClick={() => setOpen(false)}
            >
              {t.navContact}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

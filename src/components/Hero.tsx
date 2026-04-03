import { useCallback, useState, type CSSProperties, type PointerEvent } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { links } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { LeagueMarquee } from './LeagueMarquee'

export function Hero() {
  const { t } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [glow, setGlow] = useState({ x: 50, y: 35 })

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (reduceMotion) return
      const r = e.currentTarget.getBoundingClientRect()
      setGlow({
        x: ((e.clientX - r.left) / r.width) * 100,
        y: ((e.clientY - r.top) / r.height) * 100,
      })
    },
    [reduceMotion]
  )

  const spot = { '--hx': `${glow.x}%`, '--hy': `${glow.y}%` } as CSSProperties

  return (
    <section
      id="top"
      className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] min-h-[100dvh] w-screen overflow-x-clip pb-8 pt-[3.75rem] md:pb-10 md:pt-[4.25rem] lg:pt-[4.5rem]"
      aria-label={t.heroAria}
      onPointerMove={onPointerMove}
      style={spot}
    >
      {/* ——— Фон: фото на весь hero ——— */}
      <div className="pointer-events-none absolute inset-0 z-[1] min-h-[100dvh]" aria-hidden>
        <img
          src="/photos/hero.jpg"
          alt=""
          width={1920}
          height={1080}
          className="absolute inset-0 h-full min-h-[100dvh] w-full object-cover object-[center_12%] sm:object-[center_14%] lg:object-[center_16%]"
          decoding="async"
        />
      </div>

      {/* Скримы поверх фото — текст читается, лицо справа/сверху остаётся в кадре */}
      <div className="pointer-events-none absolute inset-0 z-[2] min-h-[100dvh]" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-r from-canvas from-[8%] via-canvas/88 via-[42%] to-transparent to-[78%] sm:via-[48%] sm:to-[85%] lg:via-[52%] lg:to-[92%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas from-[0%] via-transparent via-[35%] to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 from-0% via-transparent via-[25%] to-transparent" />
      </div>

      {!reduceMotion && (
        <div className="hero-mouse-spotlight absolute inset-0 z-[3] min-h-[100dvh] max-lg:opacity-50" aria-hidden />
      )}
      <div className="hero-vignette absolute inset-0 z-[2] min-h-[100dvh] opacity-35" aria-hidden />

      {/* Контент поверх фона */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-content flex-col justify-center px-5 py-10 md:min-h-[calc(100dvh-5.5rem)] md:px-10 md:py-14 lg:py-16">
        <div className="relative max-w-xl lg:max-w-2xl">
          <div
            className="pointer-events-none absolute -left-1 top-2 hidden h-28 w-px bg-gradient-to-b from-accent/80 via-accent/20 to-transparent sm:block md:-left-2"
            aria-hidden
          />

          <div className="hero-animate-in hero-d-0 mb-6 inline-flex flex-wrap items-center gap-3 sm:mb-7">
            <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent sm:w-12" aria-hidden />
            <div className="shine-border-wrap inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-black/25 px-3 py-1.5 backdrop-blur-md sm:px-3.5 sm:py-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/70 opacity-70 motion-reduce:animate-none" />
                <span className="relative h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(255,106,19,0.9)]" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-100 [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_2px_12px_rgba(0,0,0,0.75)] sm:text-[11px]">
                {t.heroBadge}
              </span>
            </div>
          </div>

          <h1 className="hero-animate-in hero-d-1 font-display text-hero font-bold tracking-tight drop-shadow-[0_0_1px_rgba(0,0,0,0.95)] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
            <span className="hero-title-line block text-white">{t.heroFirstName}</span>
            <span className="hero-surname mt-2 block sm:mt-2.5">{t.heroSurname}</span>
          </h1>

          <p className="hero-animate-in hero-d-1 mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-zinc-400 [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_0_18px_rgba(0,0,0,0.65)] sm:mt-4 sm:text-[11px]">
            mfl.life
          </p>

          <div className="hero-line-in premium-rule mt-6 max-w-[5rem] sm:mt-8" aria-hidden />

          <div className="hero-animate-in hero-d-2 mt-6 flex flex-wrap gap-2 sm:mt-8">
            {t.heroRoles.map((label) => (
              <span
                key={label}
                className="rounded-lg border border-white/[0.12] bg-black/20 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-zinc-300 [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_2px_10px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:text-[11px]"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="hero-animate-in hero-d-3 mt-8 border-l border-accent/40 pl-5 sm:mt-10 sm:pl-6 md:pl-7">
            <p className="max-w-measure-lg font-serif text-[1.05rem] leading-[1.72] text-zinc-200 sm:text-[1.08rem] lg:text-[clamp(1.06rem,1.12vw,1.22rem)] [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_2px_12px_rgba(0,0,0,0.8),0_0_24px_rgba(0,0,0,0.55)]">
              {t.heroLead}
            </p>
          </div>

          <div className="hero-animate-in hero-d-4 mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-stretch">
            <a
              href="#contact"
              className="btn-epic-primary inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-zinc-100 px-6 py-3.5 text-[13px] font-bold tracking-wide text-canvas shadow-glow transition-all duration-interactive ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_0_48px_-6px_rgba(255,106,19,0.45)] active:scale-[0.98] motion-reduce:active:scale-100 sm:w-auto sm:px-8"
            >
              {t.heroCtaContact}
            </a>
            <a
              href={links.mfl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-[13px] font-semibold tracking-wide text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_2px_14px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-interactive hover:border-accent/45 hover:bg-white/15 active:scale-[0.98] motion-reduce:active:scale-100 sm:w-auto sm:px-8"
            >
              {t.heroCtaMfl}
            </a>
            <a
              href={links.champs}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center text-[13px] font-medium text-zinc-400 underline decoration-accent/45 underline-offset-[7px] [text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_0_16px_rgba(0,0,0,0.55)] transition-colors hover:text-accent-dim sm:w-auto sm:justify-start sm:px-2"
            >
              {t.heroCtaTables}
            </a>
          </div>
        </div>

        <p className="hero-animate-in hero-d-6 pointer-events-none absolute bottom-6 right-5 max-w-[10rem] text-right font-sans text-[9px] uppercase leading-relaxed tracking-[0.3em] text-zinc-500 sm:bottom-8 sm:right-8 sm:max-w-none sm:text-[10px] lg:bottom-10">
          {t.heroPortraitCaption}
        </p>
      </div>

      <div className="hero-animate-in hero-d-5 relative z-10 mt-4 w-full sm:mt-6">
        <LeagueMarquee fullBleed />
      </div>

      <div className="relative z-10 mx-auto mt-8 max-w-content px-5 md:mt-10 md:px-10">
        <a
          href="#bio"
          className="hero-animate-in hero-d-5 mx-auto flex max-w-xs flex-col items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.34em] text-zinc-500 transition-colors hover:text-accent"
        >
          <span className="motion-safe:animate-scroll-hint">
            <span className="block h-10 w-px rounded-full bg-gradient-to-b from-accent via-accent/45 to-transparent shadow-[0_0_14px_rgba(255,106,19,0.45)]" />
          </span>
          {t.heroScrollBio}
        </a>
      </div>
    </section>
  )
}

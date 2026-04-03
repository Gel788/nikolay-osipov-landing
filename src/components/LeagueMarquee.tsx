import { Fragment } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

function TickerSegment({ suffix, items }: { suffix: string; items: readonly string[] }) {
  return (
    <div className="flex shrink-0 items-center gap-x-4 pr-10 sm:gap-x-5 sm:pr-14 md:gap-x-6 md:pr-20">
      {items.map((name, i) => (
        <Fragment key={`${suffix}-${name}-${i}`}>
          {i > 0 && (
            <span className="select-none text-xs text-accent/50 sm:text-sm" aria-hidden>
              ✦
            </span>
          )}
          <span className="whitespace-nowrap font-display text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500 sm:text-xs md:text-sm md:tracking-[0.26em]">
            {name}
          </span>
        </Fragment>
      ))}
    </div>
  )
}

function MarqueeRow({
  reverse,
  className = '',
  items,
}: {
  reverse?: boolean
  className?: string
  items: readonly string[]
}) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <div className={`marquee-track ${reverse ? 'marquee-track-reverse' : ''}`}>
        <TickerSegment suffix="a" items={items} />
        <div className="marquee-ghost flex shrink-0" aria-hidden>
          <TickerSegment suffix="b" items={items} />
        </div>
      </div>
    </div>
  )
}

type LeagueMarqueeProps = {
  /** На всю ширину экрана, без скруглений и без «карточной» рамки */
  fullBleed?: boolean
}

export function LeagueMarquee({ fullBleed = false }: LeagueMarqueeProps) {
  const { t } = useLanguage()
  const items = t.leagueTicker

  if (fullBleed) {
    return (
      <div
        className="marquee-hover-pause marquee-band-full relative w-full cursor-default overflow-hidden border-y border-white/[0.09] bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.03)_50%,transparent_100%)] py-3 shadow-[inset_0_1px_0_rgba(255,106,19,0.06)] md:py-3.5"
        role="region"
        aria-label={t.marqueeAria}
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-canvas to-transparent sm:w-10"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-canvas to-transparent sm:w-10"
          aria-hidden
        />
        <MarqueeRow className="border-b border-white/[0.06] py-1 md:py-1.5" items={items} />
        <MarqueeRow reverse className="py-1 md:py-1.5" items={items} />
      </div>
    )
  }

  return (
    <div
      className="marquee-hover-pause relative w-full cursor-default overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-white/[0.05] to-canvas-lift/95 shadow-[0_0_60px_-28px_rgba(255,106,19,0.12)] backdrop-blur-md"
      role="region"
      aria-label={t.marqueeAria}
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-canvas via-canvas/95 to-transparent sm:w-14 md:w-20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-canvas via-canvas/95 to-transparent sm:w-14 md:w-20"
        aria-hidden
      />
      <MarqueeRow className="border-b border-white/[0.08] py-2.5 md:py-3" items={items} />
      <MarqueeRow reverse className="py-2.5 md:py-3" items={items} />
    </div>
  )
}

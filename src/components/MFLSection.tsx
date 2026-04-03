import { useLanguage } from '../contexts/LanguageContext'
import { links } from '../data/content'

export function MFLSection() {
  const { t } = useLanguage()

  return (
    <section id="mfl" className="section-stack">
      <div
        className="section-blob right-[-10%] top-16 h-64 w-64 bg-accent/10 md:right-0 md:top-24 md:h-72 md:w-72"
        aria-hidden
      />

      <div className="relative lg:grid lg:grid-cols-[minmax(0,200px)_1fr] lg:gap-12 xl:gap-16">
        <header className="mb-8 lg:mb-0">
          <p className="label-num">{t.sectionLeague}</p>
          <h2 className="mt-4 font-display text-section font-semibold text-white md:mt-5">{t.mflTitle}</h2>
          <div className="premium-rule mt-6 max-w-[3.5rem]" aria-hidden />
        </header>

        <div className="space-y-7 md:space-y-8">
          <div className="surface-glass max-w-measure-lg space-y-5 p-6 prose-site md:p-8">
            <p>{t.mflP1}</p>
            <p>{t.mflP2}</p>
          </div>

          <a
            href={links.mfl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-[13px] font-semibold text-canvas shadow-glow-sm transition-all duration-interactive hover:-translate-y-0.5 hover:bg-white hover:shadow-glow active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 md:px-6 md:py-3"
          >
            mfl.life
            <span className="text-canvas/60" aria-hidden>
              →
            </span>
          </a>

          <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
            {t.milestones.map((m, idx) => (
              <div
                key={`${m.year}-${idx}`}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.02] px-5 py-6 backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-glow-sm motion-reduce:hover:translate-y-0 md:px-6 md:py-7"
              >
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-70"
                  aria-hidden
                />
                <p className="font-display text-2xl font-semibold tabular-nums text-white md:text-3xl">{m.year}</p>
                <p className="mt-3 text-[13px] leading-snug text-zinc-500 transition-colors group-hover:text-zinc-400 md:mt-3.5">
                  {m.text}
                </p>
              </div>
            ))}
          </div>

          <div className="surface-glass relative overflow-hidden px-5 py-6 md:px-6 md:py-7">
            <div className="flex flex-wrap items-center gap-2">
              <p className="w-full text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 md:text-[11px]">
                {t.mflClubsLabel}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5 md:mt-2.5 md:gap-2">
                {t.clubsChips.map((name) => (
                  <span
                    key={name}
                    className="rounded-full border border-white/[0.1] bg-canvas/40 px-2.5 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-400 transition-colors hover:border-accent/25 hover:text-zinc-200 md:px-3 md:py-1.5 md:text-[10px] md:tracking-[0.14em]"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-snug text-zinc-600 md:mt-4">{t.mflClubsFootnote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useLanguage } from '../contexts/LanguageContext'

export function NaPikeSection() {
  const { t } = useLanguage()

  return (
    <section id="napeke" className="section-stack">
      <div className="section-blob left-[-20%] top-1/4 h-60 w-60 bg-brand-violet/14 md:left-0 md:h-64 md:w-64" aria-hidden />

      <div className="relative lg:grid lg:grid-cols-[minmax(0,200px)_1fr] lg:gap-12 xl:gap-16">
        <header className="mb-8 lg:mb-0">
          <p className="label-num">{t.sectionTournament}</p>
          <h2 className="mt-4 font-display text-section font-semibold text-white md:mt-5">{t.napekeTitle}</h2>
          <div className="premium-rule mt-6 max-w-[3.5rem]" aria-hidden />
        </header>

        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          <div className="surface-glass relative flex flex-col justify-center p-6 md:p-8">
            <p className="absolute right-4 top-4 font-display text-5xl font-bold tabular-nums text-white/[0.04] md:right-5 md:top-5 md:text-6xl">
              6×6
            </p>
            <p className="prose-site relative max-w-measure-lg text-[0.95rem] leading-[1.65]">{t.napekeLead}</p>
          </div>

          <ul className="flex flex-col gap-2 md:gap-2.5">
            {t.napekePoints.map((line, idx) => (
              <li
                key={line}
                className="group surface-glass flex gap-4 px-4 py-4 transition-all duration-300 hover:border-accent/25 hover:shadow-glow-sm md:gap-5 md:px-5 md:py-4"
              >
                <span
                  className="font-display text-xl font-semibold tabular-nums text-accent/70 transition-colors group-hover:text-accent md:text-2xl"
                  aria-hidden
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <span
                    className="mb-1.5 block h-px w-8 bg-gradient-to-r from-accent/60 to-transparent md:mb-2 md:w-10"
                    aria-hidden
                  />
                  <span className="text-[0.92rem] leading-snug text-zinc-300 md:text-[0.95rem]">{line}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

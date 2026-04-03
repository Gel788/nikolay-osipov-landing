import { useLanguage } from '../contexts/LanguageContext'
import { links, pressLinkItems } from '../data/content'

export function PressSection() {
  const { t } = useLanguage()

  return (
    <section id="press" className="section-stack">
      <div
        className="section-blob bottom-0 right-1/4 h-72 w-72 translate-y-1/4 bg-accent/8 md:h-80 md:w-80"
        aria-hidden
      />

      <div className="relative lg:grid lg:grid-cols-[minmax(0,200px)_1fr] lg:gap-12 xl:gap-16">
        <header className="mb-8 lg:mb-0">
          <p className="label-num">{t.sectionPress}</p>
          <h2 className="mt-4 font-display text-section font-semibold text-white md:mt-5">{t.pressIntro}</h2>
          <div className="premium-rule mt-6 max-w-[3.5rem]" aria-hidden />
        </header>

        <div>
          <div className="surface-glass relative max-w-measure-lg overflow-hidden p-6 md:p-8">
            <div
              className="pointer-events-none absolute -right-6 top-0 h-24 w-24 rounded-full bg-accent/20 blur-3xl md:h-28 md:w-28"
              aria-hidden
            />
            <div className="flex gap-6 md:gap-8">
              <div
                className="w-1 shrink-0 rounded-full bg-gradient-to-b from-accent via-accent/50 to-transparent"
                aria-hidden
              />
              <div>
                <p className="font-serif text-[1.35rem] font-normal leading-snug text-zinc-50 md:text-[1.5rem] md:leading-snug">
                  {t.pressHighlight}
                </p>
                <p className="mt-5 text-sm text-zinc-500 md:mt-6">
                  <a
                    href={links.pressReferee}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 text-zinc-300 transition-colors hover:border-accent/30 hover:text-accent-dim md:px-4 md:py-2"
                  >
                    {t.pressHighlightSource}
                    <span aria-hidden>↗</span>
                  </a>
                </p>
              </div>
            </div>
          </div>

          <ul className="mt-6 space-y-1.5 md:mt-7 md:space-y-2">
            {pressLinkItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group surface-glass flex min-h-[52px] items-center justify-between gap-3 px-3 py-3 transition-all duration-interactive hover:-translate-y-0.5 hover:border-accent/22 hover:shadow-glow-sm active:scale-[0.99] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 md:gap-4 md:px-4 md:py-3.5"
                >
                  <span className="max-w-[min(100%,26rem)] text-[13px] leading-snug text-zinc-400 transition-colors group-hover:text-zinc-100">
                    {t.pressLinkLabels[item.id]}
                  </span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-canvas/50 text-zinc-500 transition-all duration-300 group-hover:border-accent/35 group-hover:bg-accent/10 group-hover:text-accent"
                    aria-hidden
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

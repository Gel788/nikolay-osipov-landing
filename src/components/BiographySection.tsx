import { useLanguage } from '../contexts/LanguageContext'
import { links } from '../data/content'

export function BiographySection() {
  const { t } = useLanguage()

  return (
    <section id="bio" className="relative scroll-mt-28 md:scroll-mt-32">
      <div
        className="section-blob -left-32 top-0 h-64 w-64 bg-accent/12 md:-left-20 md:h-80 md:w-80"
        aria-hidden
      />
      <div
        className="section-blob bottom-12 right-[-20%] h-56 w-56 bg-brand-violet/12 md:right-0"
        aria-hidden
      />

      <div className="relative lg:grid lg:grid-cols-[minmax(0,200px)_1fr] lg:gap-12 xl:gap-16">
        <header className="mb-8 lg:mb-0">
          <p className="label-num">{t.sectionBio}</p>
          <h2 className="mt-4 font-display text-[clamp(1.85rem,3.8vw,2.6rem)] font-semibold leading-[1.08] tracking-tight text-white md:mt-5">
            {t.bioTitle}
          </h2>
          <div className="premium-rule mt-6 max-w-[4.5rem] md:mt-7" aria-hidden />
        </header>

        <div className="space-y-7 md:space-y-8">
          <p className="prose-lead max-w-measure-lg text-zinc-200">{t.bioLead}</p>

          <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
            {t.bioFacts.map((row) => (
              <div
                key={row.label}
                className="group surface-glass relative overflow-hidden p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-glow-sm motion-reduce:hover:translate-y-0 md:p-6"
              >
                <div
                  className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-accent/40 opacity-60 transition-opacity group-hover:opacity-100"
                  aria-hidden
                />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">{row.label}</p>
                <p className="mt-2.5 text-sm leading-snug text-zinc-200">{row.value}</p>
              </div>
            ))}
          </div>

          <div className="surface-glass max-w-measure-lg space-y-5 p-6 prose-site md:space-y-5 md:p-8">
            <p>{t.bioP1}</p>
            <p>{t.bioP2}</p>
            <p>{t.bioP3}</p>
          </div>

          <aside className="surface-glass relative overflow-hidden px-6 py-8 md:px-10 md:py-9">
            <span
              className="pointer-events-none absolute left-5 top-2 font-display text-6xl font-bold leading-none text-accent/[0.12] md:left-6 md:text-7xl"
              aria-hidden
            >
              «
            </span>
            <div
              className="pointer-events-none absolute -right-12 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
              aria-hidden
            />
            <p className="relative font-serif text-lg font-normal italic leading-snug text-zinc-100 md:text-xl">
              {t.bioPullQuote}
            </p>
            <p className="relative mt-4 text-[11px] uppercase tracking-[0.2em] text-zinc-500 md:mt-5">{t.bioPullCite}</p>
          </aside>

          <p>
            <a
              href={links.player}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-200 transition-all duration-300 hover:border-accent/35 hover:bg-white/[0.07] hover:text-white hover:shadow-glow-sm md:gap-3 md:px-5 md:py-2.5"
            >
              <span className="text-accent">↗</span>
              {t.bioPlayerLink}
            </a>
          </p>
        </div>
      </div>

      <figure className="group relative mt-10 overflow-hidden rounded-2xl premium-frame md:mt-12">
        <img
          src="/photos/about.jpg"
          alt=""
          width={1400}
          height={933}
          loading="lazy"
          className="aspect-[21/9] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.015] motion-reduce:group-hover:scale-100 md:aspect-[3/1]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent opacity-90"
          aria-hidden
        />
        <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 border-t border-white/[0.08] bg-canvas/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500 backdrop-blur-md md:px-6 md:py-2.5">
          {t.bioFigureCaption}
        </figcaption>
      </figure>
    </section>
  )
}

import { useLanguage } from '../contexts/LanguageContext'
import { contactEmail, links } from '../data/content'

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="section-stack">
      <div className="section-blob left-1/2 top-0 h-56 w-[24rem] -translate-x-1/2 bg-accent/12 md:h-64" aria-hidden />

      <div className="relative lg:grid lg:grid-cols-[minmax(0,200px)_1fr] lg:gap-12 xl:gap-16">
        <header className="mb-8 lg:mb-0">
          <p className="label-num">{t.sectionContact}</p>
          <h2 className="mt-4 font-display text-section font-semibold text-white md:mt-5">{t.contactTitle}</h2>
          <div className="premium-rule mt-6 max-w-[3.5rem]" aria-hidden />
        </header>

        <div className="flex max-w-measure-lg flex-col gap-8 md:gap-10">
          <div className="group/card relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-white/[0.06] via-canvas-panel/55 to-canvas p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset,0_32px_80px_-40px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[box-shadow,border-color] duration-interactive hover:border-white/[0.14] hover:shadow-[0_0_0_1px_rgba(255,106,19,0.12)_inset,0_28px_72px_-36px_rgba(0,0,0,0.5),0_0_48px_-20px_rgba(255,106,19,0.15)] md:p-9">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-accent/20 blur-[88px]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
              aria-hidden
            />

            <p className="relative prose-site text-[0.95rem]">{t.contactLead}</p>

            <p className="relative mt-6 md:mt-7">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-block break-all rounded-xl border border-white/[0.1] bg-white/[0.06] px-4 py-3 font-display text-[clamp(1.05rem,3.2vw,1.45rem)] font-semibold text-white transition-all duration-300 hover:border-accent/35 hover:bg-white/[0.09] hover:shadow-glow-sm md:px-5 md:py-3.5 md:text-[1.45rem]"
              >
                {contactEmail}
              </a>
            </p>
            <p className="relative mt-3 text-sm text-zinc-500 md:mt-4">{t.contactHint}</p>

            <div className="relative mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-7 md:mt-8 md:gap-2.5 md:pt-8">
              <a
                href={links.mfl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-zinc-300 transition-all hover:border-accent/30 hover:text-white md:gap-2 md:px-5 md:py-2.5"
              >
                {t.contactMflChip}
                <span className="text-zinc-500" aria-hidden>
                  ↗
                </span>
              </a>
              <a
                href={links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-zinc-300 transition-all hover:border-accent/30 hover:text-white md:gap-2 md:px-5 md:py-2.5"
              >
                {t.contactTelegramChip}
                <span className="text-zinc-500" aria-hidden>
                  ↗
                </span>
              </a>
              <a
                href={links.player}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-zinc-300 transition-all hover:border-accent/30 hover:text-white md:gap-2 md:px-5 md:py-2.5"
              >
                {t.contactPlayerChip}
                <span className="text-zinc-500" aria-hidden>
                  ↗
                </span>
              </a>
              <a
                href="#bio"
                className="inline-flex items-center rounded-full border border-transparent px-4 py-2 text-[13px] text-zinc-500 transition-colors hover:text-zinc-300"
              >
                {t.contactBioChip}
              </a>
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.035] via-canvas-panel/35 to-canvas p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_56px_-36px_rgba(0,0,0,0.45)] backdrop-blur-sm md:p-8">
            <div
              className="pointer-events-none absolute -right-16 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-accent/[0.12] blur-[72px]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent/25 via-white/15 to-transparent"
              aria-hidden
            />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
              <div className="min-w-0 max-w-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-zinc-500">{t.contactStudioEyebrow}</p>
                <p className="mt-3 font-display text-[1.35rem] font-semibold tracking-tight text-white sm:text-[1.5rem]">
                  FL App
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-zinc-500 sm:text-[0.9375rem]">{t.contactStudioLead}</p>
              </div>
              <a
                href={links.flApp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footerCreditsAria}
                className="group/dev shrink-0 inline-flex items-center justify-center gap-2 self-start rounded-xl border border-white/[0.12] bg-white/[0.06] px-5 py-3.5 text-[13px] font-semibold text-zinc-200 shadow-[0_0_0_1px_rgba(0,0,0,0.25)_inset] transition-all duration-interactive hover:border-accent/40 hover:bg-white/[0.1] hover:text-white hover:shadow-[0_0_40px_-12px_rgba(255,106,19,0.35)] md:self-center md:px-6"
              >
                {t.contactStudioCta}
                <span className="text-zinc-500 transition-colors group-hover/dev:text-accent" aria-hidden>
                  ↗
                </span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

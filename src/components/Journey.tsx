import { JOURNEY } from '../data/portfolio';
import { BrushRule, BrushUnderline, InkReveal } from './InkReveal';

export function Journey() {
  return (
    <section
      id="journey"
      className="paper-grain relative scroll-mt-16 bg-[#F8F6F2] py-20 text-[#1A1A1A] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <InkReveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#8B1E24]">
              03 / Journey &amp; Timeline
            </p>
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#75706A]">
              Chronological Log
            </p>
          </div>
        </InkReveal>

        <BrushRule colorClass="bg-[#1A1A1A]/15" delay={0.1} className="my-5" />

        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <InkReveal direction="wipe" className="w-fit">
            <h2 className="section-display uppercase text-[#1A1A1A]">
              BUILT, SHIPPED,
              <br />
              REPEATED.
            </h2>
            <BrushUnderline color="#8B1E24" delay={0.35} className="mt-2 max-w-sm" />
          </InkReveal>

          <InkReveal delay={0.2}>
            <p className="max-w-sm text-sm leading-relaxed text-[#4E4A46] sm:text-[15px]">
              Shipping focused AI software while grounding every project in strong computer
              science fundamentals.
            </p>
          </InkReveal>
        </div>

        {/* Clean horizontal-row timeline */}
        <div className="relative" role="list" aria-label="Career and education timeline">
          {JOURNEY.map((entry, idx) => (
            <div key={`${entry.date}-${entry.title}`} role="listitem">
              <BrushRule colorClass="bg-[#1A1A1A]/18" delay={0.05 * idx} />
              <InkReveal delay={0.08 + idx * 0.08}>
                <div className="group relative grid grid-cols-1 gap-3 px-1 py-7 transition-colors duration-300 hover:bg-[#EFECE5]/80 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-4 sm:py-8">
                  {/* Sliding crimson ink bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 left-0 w-[3px] origin-top scale-y-0 bg-[#8B1E24] transition-transform duration-300 ease-out group-hover:scale-y-100"
                  />

                  {/* Date column */}
                  <div className="flex items-center gap-3 sm:col-span-3">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full border transition-colors duration-300 ${
                        entry.highlight
                          ? 'border-[#8B1E24] bg-[#8B1E24]'
                          : 'border-[#8B1E24] bg-transparent group-hover:bg-[#8B1E24]'
                      }`}
                    />
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#8B1E24] sm:text-[13px]">
                      {entry.date}
                    </span>
                  </div>

                  {/* Milestone details */}
                  <div className="sm:col-span-6">
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-[-0.015em] text-[#1A1A1A] transition-colors group-hover:text-[#8B1E24] sm:text-xl">
                      {entry.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4E4A46] sm:text-[15px]">
                      {entry.detail}
                    </p>
                  </div>

                  {/* Right category badge */}
                  <div className="sm:col-span-3 sm:text-right">
                    <span className="inline-block rounded-[2px] border border-[#1A1A1A]/16 bg-[#F8F6F2] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.12em] text-[#4E4A46]">
                      {entry.category}
                    </span>
                  </div>
                </div>
              </InkReveal>
            </div>
          ))}
          <BrushRule colorClass="bg-[#1A1A1A]/18" delay={0.3} />
        </div>
      </div>
    </section>
  );
}

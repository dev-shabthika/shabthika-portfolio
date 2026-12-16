import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { TIMELINE_ENTRIES, type TimelineEntry } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CATEGORY_ICON: Record<TimelineEntry['category'], typeof Briefcase> = {
  Internship: Briefcase,
  Achievement: Award,
  Education: GraduationCap,
};

export default function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="experience"
      className="border-b border-[#C0C0C0]/30 bg-[#65483E] py-20 dark:bg-[#261B17] lg:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-6 reveal-base ${isVisible ? 'reveal-visible' : ''}`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-wide text-[#DCD3EF]">
                04 · Experience &amp; Milestones
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                First industry steps and early recognition.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#E4E3E8]">
                Every milestone so far—from completing my two-month internship at Define InfoTech
                Pvt. Ltd. to earning 4th place in the college internship ranking—has reinforced
                how much I enjoy learning by shipping practical work.
              </p>

              {/* Featured Recognition Highlight Box */}
              <div className="mt-8 rounded-2xl border border-[#C0C0C0] bg-[#F3F3F5] p-6 text-[#2D1F1A] shadow-md shadow-[#2A1D18]/20 dark:border-[#C0C0C0]/25 dark:bg-[#33241F] dark:text-[#FAF9FB]">
                <p className="text-xs font-medium text-[#65483E] dark:text-[#C8C7CC]">
                  Internship Highlight
                </p>
                <p className="mt-1.5 font-display text-xl font-bold text-[#2D1F1A] dark:text-white">
                  Define InfoTech Pvt. Ltd.
                </p>
                <p className="mt-1 font-mono-tabular text-xs font-semibold text-[#65483E] dark:text-[#DCD3EF]">
                  2 Months · Student Attendance Automation
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#4A362F] dark:text-[#E2E1E6]">
                  Successfully completed the internship and secured{' '}
                  <strong className="font-semibold text-[#2D1F1A] dark:text-[#DCD3EF]">
                    4th place
                  </strong>{' '}
                  in the college internship ranking.
                </p>
              </div>
            </div>
          </div>

          {/* Right Vertical Editorial Timeline */}
          <div className="lg:col-span-8">
            <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-[#C0C0C0]/50">
              {TIMELINE_ENTRIES.map((entry) => {
                const Icon = CATEGORY_ICON[entry.category];
                return (
                  <article key={entry.id} className="relative pl-14">
                    {/* Timeline Node */}
                    <div className="absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-[#C0C0C0]/70 bg-[#DCD3EF] text-[#2D1F1A] shadow-xs">
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="rounded-2xl border border-[#C0C0C0] bg-[#F3F3F5] p-6 text-[#2D1F1A] shadow-sm shadow-[#2A1D18]/15 transition-colors duration-200 hover:border-[#DCD3EF] dark:border-[#C0C0C0]/25 dark:bg-[#33241F] dark:text-[#FAF9FB] dark:hover:border-[#DCD3EF]/70">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E4A43] dark:text-[#C8C7CC]">
                        <span className="font-semibold text-[#65483E] dark:text-[#DCD3EF]">
                          {entry.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{entry.period}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-[#2D1F1A] dark:text-white">
                        {entry.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#573D34] dark:text-[#DCD3EF]">
                        {entry.organization}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#4A362F] dark:text-[#E2E1E6]">
                        {entry.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#C0C0C0]/60 pt-4 text-xs text-[#533B33] dark:border-[#C0C0C0]/20 dark:text-[#D4D3D8]">
                        {entry.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="text-[#65483E] dark:text-[#DCD3EF]"
                            >
                              —
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

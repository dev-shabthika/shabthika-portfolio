import { Globe, Lightbulb, Terminal, Wrench } from 'lucide-react';
import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CATEGORY_ICONS: Record<string, typeof Terminal> = {
  programming: Terminal,
  'web-development': Globe,
  'tools-platforms': Wrench,
  'other-interests': Lightbulb,
};

const STAGE_STYLES: Record<string, string> = {
  'Core Foundation': 'text-[#4B352D] dark:text-[#C0C0C0]',
  'Building With': 'text-[#65483E] dark:text-[#DCD3EF]',
  Exploring: 'text-[#5A3F5E] dark:text-[#DCD3EF]',
};

export default function SkillsSection() {
  const { ref, isVisible } = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="skills"
      className="border-b border-[#C0C0C0]/70 bg-[#EAEBEF] py-20 text-[#2D1F1A] dark:border-[#C0C0C0]/20 dark:bg-[#2E211C] dark:text-[#FAF9FB] lg:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-6 reveal-base ${isVisible ? 'reveal-visible' : ''}`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#65483E] dark:text-[#DCD3EF]">
              03 · Skills &amp; Technologies
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#2D1F1A] dark:text-white sm:text-4xl text-balance">
              Tools I&apos;m learning, building with, and growing into.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#533B33] dark:text-[#D4D3D8]">
            Rather than inflated skill bars, here is an honest map of what I am practicing and
            exploring right now.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#C0C0C0]/70 bg-[#DFDFE4] p-1.5 dark:border-[#C0C0C0]/20 dark:bg-[#241915] w-fit max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65483E] dark:focus-visible:ring-[#DCD3EF] ${
              activeFilter === 'all'
                ? 'bg-[#65483E] text-[#DCD3EF] shadow-xs dark:bg-[#DCD3EF] dark:text-[#2D1F1A]'
                : 'text-[#4B352D] hover:text-[#2D1F1A] dark:text-[#D4D4D8] dark:hover:text-[#DCD3EF]'
            }`}
          >
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65483E] dark:focus-visible:ring-[#DCD3EF] ${
                activeFilter === category.id
                  ? 'bg-[#65483E] text-[#DCD3EF] shadow-xs dark:bg-[#DCD3EF] dark:text-[#2D1F1A]'
                  : 'text-[#4B352D] hover:text-[#2D1F1A] dark:text-[#D4D4D8] dark:hover:text-[#DCD3EF]'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Skill Category Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-8 ${
            visibleCategories.length === 1 ? 'lg:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Terminal;
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-[#C0C0C0] bg-[#F7F7F9] p-6 shadow-sm shadow-[#65483E]/10 transition-colors duration-200 hover:border-[#65483E]/60 dark:border-[#C0C0C0]/25 dark:bg-[#3A2A24] dark:hover:border-[#DCD3EF]/50 sm:p-7"
              >
                <div className="flex items-start gap-3.5 border-b border-[#C0C0C0]/60 pb-5 dark:border-[#C0C0C0]/20">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#65483E] text-[#DCD3EF] dark:bg-[#DCD3EF] dark:text-[#2D1F1A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2D1F1A] dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5E4A43] dark:text-[#C8C7CC]">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 divide-y divide-[#C0C0C0]/55 dark:divide-[#C0C0C0]/15">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group py-3.5 first:pt-0 last:pb-0 transition-transform duration-200 hover:translate-x-1"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#2D1F1A] dark:text-[#FAF9FB]">
                          {skill.name}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            STAGE_STYLES[skill.stage] ?? 'text-[#5E4A43] dark:text-[#C8C7CC]'
                          }`}
                        >
                          {skill.stage}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#533B33] dark:text-[#D4D3D8]">
                        {skill.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

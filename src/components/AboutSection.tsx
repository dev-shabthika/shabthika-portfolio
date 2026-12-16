import { BookOpen, Compass, Sparkles } from 'lucide-react';
import { ABOUT_PARAGRAPHS, PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const MINDSET_POINTS = [
  {
    icon: Compass,
    title: 'Exploring across domains',
    detail:
      'Testing what sparks curiosity—from Python data automation to responsive web interfaces.',
  },
  {
    icon: BookOpen,
    title: 'Learning by doing',
    detail:
      'Turning classroom concepts into small, practical projects where real bugs teach the best lessons.',
  },
  {
    icon: Sparkles,
    title: 'Steady, honest growth',
    detail:
      'Proud to be a growing developer who asks thoughtful questions and iterates openly.',
  },
];

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      className="border-b border-[#C0C0C0]/70 bg-[#EAEBEF] py-20 text-[#2D1F1A] dark:border-[#C0C0C0]/20 dark:bg-[#2E211C] dark:text-[#FAF9FB] lg:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-6 reveal-base ${isVisible ? 'reveal-visible' : ''}`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading + Grounded Academic Context */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#65483E] dark:text-[#DCD3EF]">
              01 · About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#2D1F1A] dark:text-white sm:text-4xl text-balance">
              A student curious about how thoughtful software gets built.
            </h2>

            <div className="mt-8 rounded-2xl border border-[#C0C0C0] bg-[#F7F7F9] p-6 shadow-sm shadow-[#65483E]/10 dark:border-[#C0C0C0]/25 dark:bg-[#3A2A24]">
              <h3 className="font-display text-base font-semibold text-[#2D1F1A] dark:text-white">
                Current Chapter
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex flex-col gap-0.5 border-b border-[#C0C0C0]/55 pb-3 dark:border-[#C0C0C0]/20">
                  <dt className="text-xs text-[#65483E] dark:text-[#C8C7CC]">Degree</dt>
                  <dd className="font-medium text-[#2D1F1A] dark:text-[#FAF9FB]">
                    {PERSONAL_INFO.degree}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-[#C0C0C0]/55 pb-3 dark:border-[#C0C0C0]/20">
                  <dt className="text-xs text-[#65483E] dark:text-[#C8C7CC]">Institution</dt>
                  <dd className="font-medium text-[#2D1F1A] dark:text-[#FAF9FB]">
                    {PERSONAL_INFO.college}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 pt-1">
                  <div>
                    <dt className="text-xs text-[#65483E] dark:text-[#C8C7CC]">Year</dt>
                    <dd className="font-medium text-[#2D1F1A] dark:text-[#FAF9FB]">
                      {PERSONAL_INFO.yearOfStudy}
                    </dd>
                  </div>
                  <div className="text-right">
                    <dt className="text-xs text-[#65483E] dark:text-[#C8C7CC]">
                      Expected Graduation
                    </dt>
                    <dd className="font-medium text-[#2D1F1A] dark:text-[#DCD3EF] font-mono-tabular">
                      {PERSONAL_INFO.expectedGraduation}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Authentic Narrative + Mindset */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-5 text-base leading-relaxed text-[#3D2A23] dark:text-[#E5E4E8]">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#C0C0C0]/70 pt-8 dark:border-[#C0C0C0]/20 sm:grid-cols-3">
              {MINDSET_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div key={point.title}>
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#65483E] text-[#DCD3EF] dark:bg-[#DCD3EF] dark:text-[#2D1F1A]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 font-display text-sm font-semibold text-[#2D1F1A] dark:text-white">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#533B33] dark:text-[#D4D3D8]">
                      {point.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

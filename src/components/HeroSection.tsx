import { ArrowDownRight, ArrowRight, Code2, Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  HERO_EXPLORATION_LENSES,
  HERO_ROTATING_PHRASES,
  PERSONAL_INFO,
} from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export default function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [activeLensId, setActiveLensId] = useState(HERO_EXPLORATION_LENSES[0].id);
  const [imageError, setImageError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_ROTATING_PHRASES.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  const handleFrameMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !frameRef.current) return;

    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-y * 6).toFixed(2)),
      rotateY: Number((x * 6).toFixed(2)),
    });
  };

  const handleFrameMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const activeLens =
    HERO_EXPLORATION_LENSES.find((lens) => lens.id === activeLensId) ??
    HERO_EXPLORATION_LENSES[0];

  const marqueeItems = [
    'curiosity over perfection',
    'python & data analytics',
    'web development craft',
    'smart india hackathon 2026 concept',
    'define infotech internship',
    'continuous learning',
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#C0C0C0]/30 bg-gradient-to-b from-[#65483E] via-[#65483E] to-[#5B4037] dark:from-[#261B17] dark:via-[#261B17] dark:to-[#211714]"
    >
      {/* Subtle silver dot grid & soft pale lavender ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#DCD3EF]/[0.11] blur-3xl dark:bg-[#DCD3EF]/[0.08]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-14 lg:pt-16 lg:pb-20">
        {/* Top utility row inside hero: unboxed identity line + quick theme switch */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-medium tracking-wide text-[#DCD3EF]">
            {PERSONAL_INFO.identity}
          </p>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to signature warm brown theme'
                : 'Switch to deep espresso theme'
            }
            className="inline-flex items-center gap-2 rounded-lg border border-[#C0C0C0]/45 bg-[#573D34]/90 px-3 py-1.5 text-xs font-medium text-[#FAF9FB] backdrop-blur-sm transition-colors duration-200 hover:border-[#DCD3EF] hover:text-[#DCD3EF] dark:bg-[#32241F]/90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#DCD3EF]" />
                <span>Signature Warm</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#DCD3EF]" />
                <span>Deep Espresso</span>
              </>
            )}
          </button>
        </div>

        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] text-balance">
                {PERSONAL_INFO.greeting}
              </h1>

              <p className="mt-5 font-display text-xl font-medium leading-snug text-[#F0EFF2] sm:text-2xl text-balance">
                {PERSONAL_INFO.tagline}
              </p>

              {/* Animated rotating curiosity statement */}
              <div className="mt-4 flex flex-wrap items-baseline gap-x-2 text-base text-[#E2E1E6]">
                <span className="font-medium text-[#C0C0C0]">Right now, I&apos;m</span>
                <span
                  key={phraseIndex}
                  className="animate-phrase-enter font-semibold text-[#DCD3EF]"
                >
                  {HERO_ROTATING_PHRASES[phraseIndex]}
                </span>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E9E8EC]">
                {PERSONAL_INFO.heroDescription}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#DCD3EF] px-6 py-3 text-sm font-semibold text-[#2D1F1A] shadow-sm transition-all duration-200 hover:bg-[#CEC2EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#65483E] whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#C0C0C0]/65 bg-[#573D34]/75 px-6 py-3 text-sm font-semibold text-[#FAF9FB] transition-all duration-200 hover:border-[#DCD3EF] hover:text-[#DCD3EF] hover:-translate-y-0.5 dark:bg-[#32241F]/75 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowDownRight className="h-4 w-4 text-[#DCD3EF]" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Silver-Framed Perspective Showcase */}
          <div className="lg:col-span-6 flex flex-col">
            <div
              ref={frameRef}
              onMouseMove={handleFrameMouseMove}
              onMouseLeave={handleFrameMouseLeave}
              className="group relative flex h-full flex-col justify-between rounded-2xl border border-[#C0C0C0] bg-[#EFEFF2] p-4 shadow-lg shadow-[#2B1D18]/20 transition-transform duration-200 ease-out dark:border-[#C0C0C0]/30 dark:bg-[#33241F]"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
            >
              {/* Artwork frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#C0C0C0]/70 bg-[#E2E2E6] dark:border-[#C0C0C0]/20 dark:bg-[#261B17]">
                {!imageError ? (
                  <img
                    src={PERSONAL_INFO.heroImage}
                    alt={PERSONAL_INFO.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EAEAEF] to-[#D8D8DF] p-6 text-center dark:from-[#3A2A24] dark:to-[#261B17]">
                    <Code2 className="h-10 w-10 text-[#65483E] dark:text-[#DCD3EF]" />
                    <p className="font-display text-lg font-semibold text-[#2D1F1A] dark:text-white">
                      Shabthika&apos;s Study &amp; Build Space
                    </p>
                    <p className="max-w-xs text-xs text-[#573D34] dark:text-[#D4D4D8]">
                      Python, data experiments, and web sketches
                    </p>
                  </div>
                )}

                {/* Measured scrim caption inside bottom corner */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#261B17]/85 via-[#261B17]/35 to-transparent p-4">
                  <p className="text-xs font-medium text-[#FAF9FB]">
                    2nd Year CSE · Anjalai Ammal Mahalingam Engineering College
                  </p>
                </div>
              </div>

              {/* Interactive Focus Switcher inside the Silver Hero Showcase */}
              <div className="mt-4">
                <div
                  role="tablist"
                  aria-label="Current exploration areas"
                  className="flex flex-wrap items-center gap-1 rounded-lg border border-[#C0C0C0]/60 bg-[#E1E1E6] p-1 dark:border-[#C0C0C0]/20 dark:bg-[#261B17]"
                >
                  {HERO_EXPLORATION_LENSES.map((lens) => {
                    const selected = lens.id === activeLens.id;
                    return (
                      <button
                        key={lens.id}
                        role="tab"
                        aria-selected={selected}
                        type="button"
                        onClick={() => setActiveLensId(lens.id)}
                        className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65483E] dark:focus-visible:ring-[#DCD3EF] ${
                          selected
                            ? 'bg-[#65483E] text-[#DCD3EF] shadow-xs dark:bg-[#DCD3EF] dark:text-[#2D1F1A]'
                            : 'text-[#4B352D] hover:text-[#2D1F1A] dark:text-[#D4D4D8] dark:hover:text-[#DCD3EF]'
                        }`}
                      >
                        {lens.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 px-1">
                  <p className="text-sm font-semibold text-[#2D1F1A] dark:text-white">
                    {activeLens.focus}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E3830] dark:text-[#D9D8DC]">
                    {activeLens.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Snapshot Row below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#C0C0C0]/30 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-[#C0C0C0]">Education</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              {PERSONAL_INFO.degree}
            </p>
            <p className="mt-0.5 text-xs text-[#DCD3EF]">{PERSONAL_INFO.college}</p>
          </div>

          <div>
            <p className="text-xs text-[#C0C0C0]">Academic Milestone</p>
            <p className="mt-1 font-display text-base font-semibold text-white font-mono-tabular">
              2nd Year · Class of {PERSONAL_INFO.expectedGraduation}
            </p>
            <p className="mt-0.5 text-xs text-[#DCD3EF]">
              Growing through projects &amp; practice
            </p>
          </div>

          <div>
            <p className="text-xs text-[#C0C0C0]">Industry Experience</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              Define InfoTech Pvt. Ltd.
            </p>
            <p className="mt-0.5 text-xs text-[#DCD3EF] font-mono-tabular">
              2-month internship completed
            </p>
          </div>

          <div>
            <p className="text-xs text-[#C0C0C0]">College Recognition</p>
            <p className="mt-1 font-display text-base font-semibold text-white font-mono-tabular">
              4th Place Ranking
            </p>
            <p className="mt-0.5 text-xs text-[#DCD3EF]">College internship evaluation</p>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[#C0C0C0]/25 bg-[#523A32]/90 py-3 dark:bg-[#1E1512]/90"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-[#E4E4E7]">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#DCD3EF]">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

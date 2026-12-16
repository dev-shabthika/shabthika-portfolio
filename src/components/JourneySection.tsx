import { ChevronLeft, ChevronRight, NotebookPen } from 'lucide-react';
import { useState } from 'react';
import { JOURNEY_CHAPTERS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function JourneySection() {
  const { ref, isVisible } = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(0);

  const currentChapter = JOURNEY_CHAPTERS[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? JOURNEY_CHAPTERS.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === JOURNEY_CHAPTERS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="journey"
      className="border-b border-[#C0C0C0]/70 bg-[#EAEBEF] py-20 text-[#2D1F1A] dark:border-[#C0C0C0]/20 dark:bg-[#2E211C] dark:text-[#FAF9FB] lg:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-6 reveal-base ${isVisible ? 'reveal-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#65483E] dark:text-[#DCD3EF]">
            05 · Behind The Scenes
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#2D1F1A] dark:text-white sm:text-4xl text-balance">
            My learning notebook: exploring, breaking things, and trying again.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4E3830] dark:text-[#D4D3D8]">
            Polished screenshots rarely show the messy middle. Flip through four honest chapters of
            how I approach learning computer science right now.
          </p>
        </div>

        {/* Interactive Learning Notebook */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Chapter Selector List */}
          <div className="space-y-2.5 lg:col-span-5" role="tablist" aria-label="Journey chapters">
            {JOURNEY_CHAPTERS.map((chapter, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65483E] dark:focus-visible:ring-[#DCD3EF] ${
                    isSelected
                      ? 'border-[#65483E] bg-[#65483E] text-white shadow-sm dark:border-[#DCD3EF] dark:bg-[#3F2D27]'
                      : 'border-[#C0C0C0] bg-[#F7F7F9] text-[#2D1F1A] hover:border-[#65483E]/60 dark:border-[#C0C0C0]/25 dark:bg-[#382923] dark:text-[#FAF9FB] dark:hover:border-[#DCD3EF]/50'
                  }`}
                >
                  <span
                    className={`font-mono-tabular text-xs font-semibold pt-0.5 ${
                      isSelected
                        ? 'text-[#DCD3EF]'
                        : 'text-[#65483E] dark:text-[#C8C7CC]'
                    }`}
                  >
                    {chapter.index}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-display text-base font-semibold ${
                        isSelected ? 'text-white' : 'text-[#2D1F1A] dark:text-white'
                      }`}
                    >
                      {chapter.title}
                    </p>
                    <p
                      className={`mt-0.5 text-xs ${
                        isSelected
                          ? 'text-[#DCD3EF]/90'
                          : 'text-[#5E4A43] dark:text-[#C8C7CC]'
                      }`}
                    >
                      {chapter.theme}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Reader Card */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#C0C0C0]/70 bg-[#65483E] p-7 text-white shadow-md shadow-[#2D1F1A]/15 dark:border-[#C0C0C0]/25 dark:bg-[#261B17] sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#C0C0C0]/30 pb-5">
                  <div className="flex items-center gap-2.5 text-xs font-medium text-[#DCD3EF]">
                    <NotebookPen className="h-4 w-4" />
                    <span className="font-mono-tabular">
                      Note {currentChapter.index} of 0{JOURNEY_CHAPTERS.length}
                    </span>
                  </div>
                  <span className="text-xs text-[#D4D4D8]">{currentChapter.theme}</span>
                </div>

                <div key={currentChapter.id} className="animate-phrase-enter mt-6">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {currentChapter.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#EFEFF2]">
                    {currentChapter.story}
                  </p>

                  <div className="mt-6 rounded-xl border border-[#DCD3EF]/35 bg-[#543B32] px-5 py-4 dark:bg-[#1E1512]">
                    <p className="text-xs text-[#DCD3EF]">Key Takeaway</p>
                    <p className="mt-1 font-display text-base font-semibold text-white">
                      {currentChapter.takeaway}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#C0C0C0]/30 pt-5">
                <span className="text-xs text-[#D4D4D8]">Still learning, still iterating</span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous note"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C0C0C0]/55 bg-[#543B32] text-[#FAF9FB] transition-colors hover:border-[#DCD3EF] hover:bg-[#DCD3EF] hover:text-[#2D1F1A] dark:bg-[#1E1512] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next note"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C0C0C0]/55 bg-[#543B32] text-[#FAF9FB] transition-colors hover:border-[#DCD3EF] hover:bg-[#DCD3EF] hover:text-[#2D1F1A] dark:bg-[#1E1512] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

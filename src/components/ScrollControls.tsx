import { ArrowUp, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ThemeMode } from '../hooks/useTheme';

interface ScrollControlsProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export default function ScrollControls({ theme, onToggleTheme }: ScrollControlsProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2">
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to signature warm brown theme' : 'Switch to deep espresso theme'}
        title={theme === 'dark' ? 'Signature warm brown' : 'Deep espresso'}
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#C0C0C0]/55 bg-[#543B32]/90 px-3.5 text-xs font-medium text-[#FAF9FB] shadow-sm backdrop-blur-md transition-all duration-200 hover:border-[#DCD3EF] hover:text-[#DCD3EF] dark:bg-[#221814]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF]"
      >
        {theme === 'dark' ? (
          <>
            <Sun className="h-4 w-4 text-[#DCD3EF]" />
            <span className="hidden sm:inline whitespace-nowrap">Warm</span>
          </>
        ) : (
          <>
            <Moon className="h-4 w-4 text-[#DCD3EF]" />
            <span className="hidden sm:inline whitespace-nowrap">Espresso</span>
          </>
        )}
      </button>

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C0C0C0]/55 bg-[#DCD3EF] text-[#2D1F1A] shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#CEC2EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#65483E]/92 dark:bg-[#261B17]/92 backdrop-blur-md border-b border-[#C0C0C0]/30'
          : 'bg-[#65483E]/85 dark:bg-[#261B17]/85 backdrop-blur-sm border-b border-[#C0C0C0]/15'
      }`}
    >
      {/* Strict 3-Zone Top Bar Contract */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF] rounded-sm"
        >
          {PERSONAL_INFO.name}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E4E4E7]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF] rounded-sm ${
                  isActive
                    ? 'text-[#DCD3EF]'
                    : 'hover:text-[#DCD3EF]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#DCD3EF] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#DCD3EF] px-4 py-2 text-sm font-semibold text-[#2D1F1A] shadow-xs transition-colors duration-200 hover:bg-[#CEC2EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#65483E]"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#C0C0C0]/45 bg-[#573D34] text-[#FAF9FB] transition-colors hover:border-[#DCD3EF] hover:text-[#DCD3EF] dark:bg-[#32241F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCD3EF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#C0C0C0]/30 bg-[#573D34] px-6 py-5 dark:bg-[#221814]">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2 text-left text-base font-medium text-[#F4F3F6] transition-colors hover:bg-[#65483E] hover:text-[#DCD3EF]"
              >
                <span>{link.label}</span>
                {activeSection === link.id && (
                  <span className="text-xs font-medium text-[#DCD3EF]">
                    Current
                  </span>
                )}
              </button>
            ))}

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#C0C0C0]/25 pt-4">
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#C0C0C0]/45 bg-[#65483E] px-4 py-2 text-sm font-medium text-[#FAF9FB] transition-colors hover:border-[#DCD3EF] hover:text-[#DCD3EF] whitespace-nowrap shrink-0"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-[#DCD3EF]" />
                    <span>Signature Warm</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[#DCD3EF]" />
                    <span>Deep Espresso</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#DCD3EF] px-5 py-2 text-sm font-semibold text-[#2D1F1A] transition-colors hover:bg-[#CEC2EA] whitespace-nowrap shrink-0"
              >
                Let&apos;s Connect
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

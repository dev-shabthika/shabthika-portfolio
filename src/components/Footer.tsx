import { Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[#C0C0C0]/30 bg-[#4B352D] py-10 dark:bg-[#1E1512]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-bold text-white">{PERSONAL_INFO.name}</p>
          <p className="mt-1 text-xs text-[#C0C0C0]">
            © {new Date().getFullYear()} {PERSONAL_INFO.name} · B.E. CSE Student
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#E4E4E7]">
          <a href="#about" className="transition-colors hover:text-[#DCD3EF]">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-[#DCD3EF]">
            Projects
          </a>
          <a href="#skills" className="transition-colors hover:text-[#DCD3EF]">
            Skills
          </a>
          <a href="#journey" className="transition-colors hover:text-[#DCD3EF]">
            Journey
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email Shabthika Rai"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C0C0C0]/45 bg-[#573D34] text-[#FAF9FB] transition-colors hover:border-[#DCD3EF] hover:text-[#DCD3EF] dark:bg-[#2B1E19]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C0C0C0]/45 bg-[#573D34] text-[#FAF9FB] transition-colors hover:border-[#DCD3EF] hover:text-[#DCD3EF] dark:bg-[#2B1E19]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C0C0C0]/45 bg-[#573D34] text-[#FAF9FB] transition-colors hover:border-[#DCD3EF] hover:text-[#DCD3EF] dark:bg-[#2B1E19]"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

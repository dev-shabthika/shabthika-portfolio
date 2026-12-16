import { ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';
import InteractiveSnakeDemo from './InteractiveSnakeDemo';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#241814]/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C0C0C0] bg-[#F5F5F7] p-6 text-[#2D1F1A] shadow-2xl dark:border-[#C0C0C0]/30 dark:bg-[#2B1F1A] dark:text-[#FAF9FB] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#65483E] dark:text-[#DCD3EF]">
              {project.number} · {project.type} · {project.year}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#2D1F1A] dark:text-white sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#C0C0C0] bg-white text-[#65483E] transition-colors hover:bg-[#DCD3EF]/50 hover:text-[#2D1F1A] dark:border-[#C0C0C0]/30 dark:bg-[#382923] dark:text-[#DCD3EF] dark:hover:bg-[#65483E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65483E] dark:focus-visible:ring-[#DCD3EF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media Preview */}
        <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#C0C0C0] bg-[#E2E2E6] dark:border-[#C0C0C0]/25 dark:bg-[#221814]">
          {!imageFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
              <Layers className="h-8 w-8 text-[#65483E] dark:text-[#DCD3EF]" />
              <p className="font-display text-base font-semibold text-[#2D1F1A] dark:text-white">
                {project.title}
              </p>
            </div>
          )}
        </div>

        {/* Context & Overview */}
        <div className="mt-6 space-y-5">
          {project.isConceptOnly && (
            <div className="rounded-xl border border-[#B4A7CF] bg-[#DCD3EF]/55 px-4 py-3 text-xs leading-relaxed text-[#2D1F1A] dark:border-[#DCD3EF]/35 dark:bg-[#DCD3EF]/12 dark:text-[#F4F3F6]">
              <strong className="font-semibold text-[#4B352D] dark:text-[#DCD3EF]">
                Concept Stage:
              </strong>{' '}
              CuraSaathi is presented as a Smart India Hackathon 2026 healthcare concept focusing on
              low-connectivity telehealth, rather than a fully deployed application.
            </div>
          )}

          <p className="text-sm leading-relaxed text-[#3E2B24] dark:text-[#E5E4E8] sm:text-base">
            {project.description}
          </p>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#2D1F1A] dark:text-white">
              Key Highlights &amp; Focus Areas
            </h4>
            <ul className="mt-3 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#4A362F] dark:text-[#E2E1E6]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#65483E] dark:text-[#DCD3EF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.hasInteractiveSnakePreview && (
            <div className="pt-2">
              <InteractiveSnakeDemo />
            </div>
          )}

          {/* Unboxed Technologies Line */}
          <div className="border-t border-[#C0C0C0]/65 pt-5 dark:border-[#C0C0C0]/20">
            <p className="text-xs text-[#65483E] dark:text-[#C8C7CC]">Technologies &amp; Focus</p>
            <p className="mt-1.5 font-mono-tabular text-sm font-medium text-[#2D1F1A] dark:text-[#DCD3EF]">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C0C0C0]/65 pt-5 dark:border-[#C0C0C0]/20">
            <p className="text-xs text-[#5E4A43] dark:text-[#C8C7CC]">{project.contextNote}</p>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#65483E] px-4 py-2 text-xs font-semibold text-[#FAF9FB] transition-colors hover:bg-[#4B352D] hover:text-[#DCD3EF] dark:bg-[#DCD3EF] dark:text-[#2D1F1A] dark:hover:bg-[#CEC2EA] whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" />
                <span>View Repository on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

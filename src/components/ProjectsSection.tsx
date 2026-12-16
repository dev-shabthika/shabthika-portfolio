import { ArrowUpRight, FolderGit2, Github, Layers } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectModal from './ProjectModal';

export default function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="border-b border-[#C0C0C0]/30 bg-gradient-to-b from-[#65483E] to-[#573D34] py-20 dark:from-[#261B17] dark:to-[#201713] lg:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-6 reveal-base ${isVisible ? 'reveal-visible' : ''}`}
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#DCD3EF]">
              02 · Selected Work &amp; Concepts
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Projects shaped by curiosity, internships, and problem-solving.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#DFDFE4]">
            Click any project to inspect its features, context, and design notes.
          </p>
        </div>

        {/* Dynamic Bento Showcase Grid: Featured Internship Project spans full width on top, 2 cards below */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {PROJECTS.map((project, index) => {
            const isFeatured = index === 0;
            const imageFailed = failedImages[project.id];

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#C0C0C0] bg-[#F3F3F5] shadow-md shadow-[#2A1D18]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#DCD3EF] dark:border-[#C0C0C0]/25 dark:bg-[#33241F] dark:hover:border-[#DCD3EF]/75 ${
                  isFeatured ? 'lg:col-span-12 lg:grid lg:grid-cols-12' : 'lg:col-span-6'
                }`}
              >
                {/* Visual Container */}
                <div
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`Open details for ${project.title}`}
                  className={`relative cursor-pointer overflow-hidden bg-[#E2E2E6] dark:bg-[#261B17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DCD3EF] ${
                    isFeatured ? 'aspect-[4/3] lg:aspect-auto lg:col-span-6 lg:h-full' : 'aspect-[4/3]'
                  }`}
                >
                  {!imageFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(project.id)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                      <Layers className="h-9 w-9 text-[#65483E] dark:text-[#DCD3EF]" />
                      <span className="font-display text-base font-semibold text-[#2D1F1A] dark:text-white">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isFeatured ? 'lg:col-span-6' : ''
                  }`}
                >
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E4A43] dark:text-[#C8C7CC]">
                      <span className="font-mono-tabular font-semibold text-[#65483E] dark:text-[#DCD3EF]">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{project.year}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#2D1F1A] dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#4A362F] dark:text-[#E2E1E6]">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-1.5 text-xs text-[#4A362F] dark:text-[#D9D8DC]">
                      {project.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="text-[#65483E] dark:text-[#DCD3EF]"
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[#C0C0C0]/65 pt-5 dark:border-[#C0C0C0]/20">
                    {/* Unboxed tech stack text */}
                    <p className="font-mono-tabular text-xs font-medium text-[#65483E] dark:text-[#DCD3EF]">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#65483E] px-4 py-2 text-xs font-semibold text-[#FAF9FB] transition-colors duration-200 hover:bg-[#4B352D] hover:text-[#DCD3EF] dark:bg-[#DCD3EF] dark:text-[#2D1F1A] dark:hover:bg-[#CEC2EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65483E] dark:focus-visible:ring-[#DCD3EF]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>
                          {project.hasInteractiveSnakePreview
                            ? 'Inspect & Play Preview'
                            : project.isConceptOnly
                              ? 'Read Concept Brief'
                              : 'View Case Study'}
                        </span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#C0C0C0] bg-white px-4 py-2 text-xs font-semibold text-[#2D1F1A] transition-colors duration-200 hover:border-[#65483E] hover:bg-[#DCD3EF]/45 dark:border-[#C0C0C0]/35 dark:bg-[#261B17] dark:text-[#FAF9FB] dark:hover:border-[#DCD3EF] dark:hover:text-[#DCD3EF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65483E] dark:focus-visible:ring-[#DCD3EF]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

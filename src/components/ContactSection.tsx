import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject = subject.trim() || `Hello from ${senderName.trim() || 'your portfolio'}`;
    const finalBody = [
      senderName.trim() ? `Hi Shabthika,\n\nMy name is ${senderName.trim()}.` : 'Hi Shabthika,',
      '',
      message.trim() || 'I came across your portfolio and wanted to connect!',
    ].join('\n');

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(finalBody)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-[#65483E] to-[#573D34] py-20 dark:from-[#261B17] dark:to-[#201713] lg:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-6 reveal-base ${isVisible ? 'reveal-visible' : ''}`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Links & Socials */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#DCD3EF]">
              06 · Get In Touch
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Let&apos;s connect, share ideas, or build something together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#E4E3E8]">
              I&apos;m always glad to connect with fellow students, mentors, developers, and teams
              open to curious learners. Reach out directly via email or find me on LinkedIn and
              GitHub.
            </p>

            {/* Interactive Social & Direct Contact Links */}
            <div className="mt-8 space-y-3">
              {/* Email Card */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C0C0C0] bg-[#F3F3F5] p-4 shadow-sm shadow-[#2A1D18]/15 dark:border-[#C0C0C0]/25 dark:bg-[#33241F]">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex min-w-0 items-center gap-3 text-[#2D1F1A] hover:text-[#65483E] dark:text-[#FAF9FB] dark:hover:text-[#DCD3EF] transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#65483E] text-[#DCD3EF] dark:bg-[#DCD3EF] dark:text-[#2D1F1A]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#65483E] dark:text-[#C8C7CC]">Email</p>
                    <p className="truncate text-sm font-semibold">{PERSONAL_INFO.email}</p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#C0C0C0] bg-white px-3 text-xs font-medium text-[#2D1F1A] transition-colors hover:border-[#65483E] hover:bg-[#DCD3EF]/55 dark:border-[#C0C0C0]/30 dark:bg-[#261B17] dark:text-[#FAF9FB] dark:hover:border-[#DCD3EF] dark:hover:text-[#DCD3EF] whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#65483E] dark:text-[#DCD3EF]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#C0C0C0] bg-[#F3F3F5] p-4 shadow-sm shadow-[#2A1D18]/15 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DCD3EF] dark:border-[#C0C0C0]/25 dark:bg-[#33241F] dark:hover:border-[#DCD3EF]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E1E1E6] text-[#65483E] transition-colors group-hover:bg-[#65483E] group-hover:text-[#DCD3EF] dark:bg-[#261B17] dark:text-[#DCD3EF] dark:group-hover:bg-[#DCD3EF] dark:group-hover:text-[#2D1F1A]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#65483E] dark:text-[#C8C7CC]">LinkedIn</p>
                    <p className="truncate text-sm font-semibold text-[#2D1F1A] dark:text-[#FAF9FB]">
                      Shabthika Rai
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#65483E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#DCD3EF]" />
              </a>

              {/* GitHub */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#C0C0C0] bg-[#F3F3F5] p-4 shadow-sm shadow-[#2A1D18]/15 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DCD3EF] dark:border-[#C0C0C0]/25 dark:bg-[#33241F] dark:hover:border-[#DCD3EF]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E1E1E6] text-[#65483E] transition-colors group-hover:bg-[#65483E] group-hover:text-[#DCD3EF] dark:bg-[#261B17] dark:text-[#DCD3EF] dark:group-hover:bg-[#DCD3EF] dark:group-hover:text-[#2D1F1A]">
                    <Github className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#65483E] dark:text-[#C8C7CC]">GitHub</p>
                    <p className="truncate text-sm font-semibold text-[#2D1F1A] dark:text-[#FAF9FB]">
                      github.com/dev-shabthika
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#65483E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#DCD3EF]" />
              </a>
            </div>
          </div>

          {/* Right Column: Functional Mailto Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeSubmit}
              className="rounded-2xl border border-[#C0C0C0] bg-[#F3F3F5] p-6 text-[#2D1F1A] shadow-md shadow-[#2A1D18]/20 dark:border-[#C0C0C0]/25 dark:bg-[#33241F] dark:text-[#FAF9FB] sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-[#2D1F1A] dark:text-white">
                Send a quick note
              </h3>
              <p className="mt-1 text-xs text-[#5E4A43] dark:text-[#C8C7CC]">
                Fill in a quick note below to open a pre-addressed email to {PERSONAL_INFO.email}.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#4B352D] dark:text-[#E2E1E6]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Ananya"
                    className="mt-1.5 w-full rounded-lg border border-[#C0C0C0] bg-white px-3.5 py-2.5 text-sm text-[#2D1F1A] placeholder:text-[#8B7D77] focus:border-[#65483E] focus:outline-none dark:border-[#C0C0C0]/30 dark:bg-[#261B17] dark:text-white dark:placeholder:text-[#A19691] dark:focus:border-[#DCD3EF]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#4B352D] dark:text-[#E2E1E6]"
                  >
                    Topic
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Collaboration, feedback, or say hi"
                    className="mt-1.5 w-full rounded-lg border border-[#C0C0C0] bg-white px-3.5 py-2.5 text-sm text-[#2D1F1A] placeholder:text-[#8B7D77] focus:border-[#65483E] focus:outline-none dark:border-[#C0C0C0]/30 dark:bg-[#261B17] dark:text-white dark:placeholder:text-[#A19691] dark:focus:border-[#DCD3EF]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#4B352D] dark:text-[#E2E1E6]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-[#C0C0C0] bg-white px-3.5 py-2.5 text-sm text-[#2D1F1A] placeholder:text-[#8B7D77] focus:border-[#65483E] focus:outline-none dark:border-[#C0C0C0]/30 dark:bg-[#261B17] dark:text-white dark:placeholder:text-[#A19691] dark:focus:border-[#DCD3EF]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#B4A7CF] bg-[#DCD3EF] px-6 py-2.5 text-sm font-semibold text-[#2D1F1A] shadow-xs transition-all duration-200 hover:bg-[#CEC2EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65483E] dark:focus-visible:ring-[#DCD3EF] whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" />
                  <span>Open Email Draft</span>
                </button>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-xs font-medium text-[#533B33] underline decoration-[#C0C0C0] underline-offset-4 transition-colors hover:text-[#2D1F1A] dark:text-[#D4D3D8] dark:hover:text-[#DCD3EF]"
                >
                  Or email directly at {PERSONAL_INFO.email}
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

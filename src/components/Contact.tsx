import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { BrushRule, BrushUnderline, InkReveal } from './InkReveal';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    SITE_CONFIG.emailSubject
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative scroll-mt-16 bg-[#1A1A1A] text-[#F8F6F2]"
    >
      {/* Crisp crimson ink transition bar */}
      <div aria-hidden="true" className="h-1.5 w-full bg-[#8B1E24]" />

      <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-8 sm:pt-28 lg:px-12 lg:pt-32">
        <InkReveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#F8F6F2]/65">
              04 / Contact
            </p>
            <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#F8F6F2]/80">
              <span className="h-2 w-2 rounded-full bg-[#8B1E24]" />
              Open for Internships
            </span>
          </div>
        </InkReveal>

        <BrushRule colorClass="bg-[#F8F6F2]/18" delay={0.12} className="my-6" />

        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <InkReveal direction="wipe" className="w-fit">
              <h2 className="section-display uppercase text-[#F8F6F2]">
                LET&apos;S BUILD
                <br />
                SOMETHING.
              </h2>
              <BrushUnderline color="#8B1E24" delay={0.35} className="mt-3 max-w-md" />
            </InkReveal>

            <InkReveal delay={0.2}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-[#F8F6F2]/78 sm:text-lg">
                Reach out for{' '}
                <strong className="font-semibold text-[#F8F6F2]">
                  Software Development Engineer
                </strong>{' '}
                or{' '}
                <strong className="font-semibold text-[#F8F6F2]">
                  AI Product Engineer
                </strong>{' '}
                internship opportunities — always excited to collaborate on ambitious products.
              </p>

              {/* Direct contact CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href={mailtoHref}
                  className="group inline-flex items-center gap-2.5 rounded-[2px] bg-[#8B1E24] px-7 py-4 font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F2] transition-colors hover:bg-[#A92830] sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#F8F6F2]/28 px-5 py-4 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.04em] text-[#F8F6F2] transition-colors hover:border-[#F8F6F2] hover:bg-[#F8F6F2]/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F8F6F2]" />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#F8F6F2]/80" />
                      <span>{SITE_CONFIG.email}</span>
                    </>
                  )}
                </button>
              </div>
            </InkReveal>
          </div>

          {/* Right editorial link block */}
          <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:pb-1">
            <InkReveal delay={0.28}>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border-b border-[#F8F6F2]/28 pb-2 font-[family-name:var(--font-heading)] text-base font-semibold tracking-wide text-[#F8F6F2] transition-colors hover:border-[#8B1E24] hover:text-[#F8F6F2]"
              >
                <Github className="h-5 w-5 text-[#F8F6F2]/80 transition-colors group-hover:text-[#8B1E24]" />
                <span>github.com/{SITE_CONFIG.githubHandle}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#F8F6F2]/50 lg:text-right">
                {SITE_CONFIG.location} · B.Tech IT &apos;29
              </p>
            </InkReveal>
          </div>
        </div>

        {/* Footer bottom copyright strip */}
        <BrushRule colorClass="bg-[#F8F6F2]/14" delay={0.2} className="mt-16 mb-7" />

        <div className="flex flex-col items-start justify-between gap-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[#F8F6F2]/55 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 text-[#F8F6F2]/75 transition-colors hover:text-[#F8F6F2]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

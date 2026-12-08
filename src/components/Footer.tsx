import {
  ArrowUp,
  Command as CommandIcon,
  EnvelopeSimple,
  FilePdf,
  GithubLogo,
  LinkedinLogo,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import type { SectionId } from '../types/portfolio';
import { LiveLocalClock } from './LiveLocalClock';

const ENGINEERING_COLOPHON = [
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS v4',
  'Cloudflare Workers',
  'GSAP',
  'Motion',
  'Lenis',
  'Vitest',
] as const;

interface FooterProps {
  onNavigate: (id: SectionId) => void;
  onOpenCommand?: () => void;
  onOpenCv?: () => void;
}

export function Footer({ onNavigate, onOpenCommand, onOpenCv }: FooterProps) {
  const { pick } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="surface-grain relative bg-[#070B12] text-[#F3F6FA] border-t border-[#F3F6FA]/10 overflow-x-clip">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-14 sm:pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#22D3EE]/35 bg-[#0E1522] font-mono text-xs font-bold text-[#22D3EE]">
                R/
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-[#F3F6FA]">
                {PROFILE.brandMark}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-[#CBD5E1]">
                {PROFILE.fullName} — {pick(PROFILE.role, PROFILE.roleId)}
              </p>
              <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
                {pick(
                  'Precision web platforms, cross-platform mobile applications, and accessible UI systems engineered for real-world reliability.',
                  'Platform web presisi, aplikasi mobile lintas-platform, dan sistem UI aksesibel yang dibangun untuk keandalan nyata.',
                )}
              </p>
            </div>
            <LiveLocalClock />
          </div>

          {/* Quick Section Navigation */}
          <div className="md:col-span-4">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#94A3B8]">
              {pick('Navigation', 'Navigasi')}
            </div>
            <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="cursor-pointer group flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-[#CBD5E1] hover:bg-[#0E1522] hover:text-[#22D3EE] transition-colors"
                >
                  <span className="font-mono text-[11px] text-[#94A3B8] group-hover:text-[#22D3EE]">
                    {item.code}
                  </span>
                  <span>{pick(item.label, item.labelId)}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Engineering Colophon */}
          <div className="md:col-span-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#94A3B8]">
              {pick('Engineering Colophon', 'Kolofon Teknis')}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
              {pick(
                'Self-hosted variable fonts, WebP assets, bilingual ID/EN engine, and reduced-motion parity:',
                'Font variabel self-hosted, aset WebP ringan, dukungan bilingual ID/EN, dan paritas reduced-motion:',
              )}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {ENGINEERING_COLOPHON.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-[#F3F6FA]/10 bg-[#0E1522] px-2 py-1 font-mono text-[11px] text-[#CBD5E1]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Monumental Blueprint Editorial Wordmark */}
        <div aria-hidden="true" className="mt-12 overflow-hidden select-none text-center">
          <p className="text-stroke-blueprint font-display text-[13vw] sm:text-[10vw] lg:text-[7.5rem] font-extrabold leading-[0.88] tracking-[-0.06em] opacity-55">
            RIJA.DEV
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-[#F3F6FA]/10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-xs text-[#94A3B8]">
            © {currentYear} {PROFILE.fullName} ({PROFILE.brandMark}).{' '}
            {pick('Engineered with care.', 'Dibangun dengan ketelitian.')}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenCv && (
              <button
                type="button"
                onClick={onOpenCv}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#22D3EE]/30 bg-[#0E1522] px-3 py-2 font-mono text-xs font-medium text-[#22D3EE] hover:border-[#22D3EE] transition-colors"
              >
                <FilePdf size={14} weight="bold" aria-hidden="true" />
                <span>CV (PDF)</span>
              </button>
            )}

            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#F3F6FA]/15 bg-[#0E1522] px-3 py-2 font-mono text-xs font-medium text-[#CBD5E1] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors"
              >
                <CommandIcon size={14} weight="bold" aria-hidden="true" />
                <span>⌘K</span>
              </button>
            )}

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F3F6FA]/12 bg-[#0E1522] text-[#CBD5E1] hover:border-[#22D3EE]/50 hover:text-[#22D3EE] transition-colors"
            >
              <GithubLogo size={17} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F3F6FA]/12 bg-[#0E1522] text-[#CBD5E1] hover:border-[#22D3EE]/50 hover:text-[#22D3EE] transition-colors"
            >
              <LinkedinLogo size={17} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.emailHref}
              aria-label={`Email ${PROFILE.email}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F3F6FA]/12 bg-[#0E1522] text-[#CBD5E1] hover:border-[#22D3EE]/50 hover:text-[#22D3EE] transition-colors"
            >
              <EnvelopeSimple size={17} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('hero')}
              className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-[#F3F6FA]/15 bg-[#0E1522] px-3.5 py-2 font-mono text-xs font-medium text-[#F3F6FA] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors"
            >
              <span>{pick('Top', 'Atas')}</span>
              <ArrowUp size={14} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

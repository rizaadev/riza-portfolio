import { useLanguage } from '../context/LanguageContext';
import { DEVELOPER_ETHOS_PILLARS, PROFILE } from '../data/portfolioData';

/**
 * Minimalist Static Developer Brand Interlude
 * Intentionally calm, spacious, and non-interactive — Swiss typographic breathing room
 * emphasizing Rija's software engineering identity before the flagship case studies.
 */
export function BrandInterludeSection() {
  const { pick } = useLanguage();

  return (
    <section
      id="ethos"
      aria-labelledby="ethos-statement"
      className="relative z-20 -mt-6 rounded-t-[2rem] md:rounded-t-[3.25rem] bg-[#F7F9FC] text-[#070B12] shadow-[0_-24px_60px_rgba(7,11,18,0.42)] overflow-x-clip py-28 sm:py-36 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
      >
        <span className="font-display text-[36vw] sm:text-[26vw] lg:text-[20rem] font-extrabold leading-none tracking-[-0.08em] text-[#070B12]/[0.032]">
          R/
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#070B12]/10 pb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
          <span>{PROFILE.brandMark} // PERSONAL MARK</span>
          <span className="hidden sm:inline text-[#0E7490]">CRAFT • CLARITY • SCALE</span>
          <span>{PROFILE.fullName.toUpperCase()}</span>
        </div>

        <div className="mx-auto max-w-4xl py-16 sm:py-20 lg:py-24 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#0E7490]">
            {pick('Developer Ethos', 'Etos Developer')}
          </p>

          <h2
            id="ethos-statement"
            className="mt-6 font-display text-3xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-[-0.035em] leading-[1.12] text-[#070B12] text-balance"
          >
            {pick('Code stays quiet when the ', 'Kode tetap tenang ketika ')}
            <span className="font-serif-editorial italic font-normal text-[#0E7490]">
              {pick('engineering craft', 'kualitas rekayasanya')}
            </span>{' '}
            {pick('speaks for itself.', 'berbicara sendiri.')}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#475569] text-balance">
            {pick(
              'Software Engineer & Web and Mobile Developer — shaping tactile interfaces with architectural calm and building resilient systems made to endure.',
              'Software Engineer & Web and Mobile Developer — membentuk antarmuka yang halus dan tenang sekaligus membangun sistem tangguh untuk jangka panjang.',
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-[#070B12]/10 pt-10 sm:grid-cols-3 sm:gap-10">
          {DEVELOPER_ETHOS_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">
                <span className="font-semibold text-[#0E7490]">{pillar.index}</span>
                <span aria-hidden="true">/</span>
                <span>{pick(pillar.label, pillar.labelId)}</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#1E293B]">
                {pick(pillar.statement, pillar.statementId)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from 'sonner';
import {
  Check,
  Copy,
  Fingerprint,
  MagnifyingGlassPlus,
  Palette,
  Sparkle,
  TextAa,
  X,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import {
  BRAND_MOCK_ASSETS,
  BRAND_SWATCHES,
  BRAND_TYPOGRAPHY,
  PROFILE,
} from '../data/portfolioData';
import type { BrandMockAsset } from '../types/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SpotlightCard } from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

interface BrandIdentitySectionProps {
  onLightboxChange?: (open: boolean) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function BrandIdentitySection({ onLightboxChange }: BrandIdentitySectionProps) {
  const { pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lightboxAsset, setLightboxAsset] = useState<BrandMockAsset | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const onLightboxChangeRef = useRef(onLightboxChange);
  onLightboxChangeRef.current = onLightboxChange;

  const portraitAsset = BRAND_MOCK_ASSETS[0];
  const workspaceAsset = BRAND_MOCK_ASSETS[1];
  const collateralAsset = BRAND_MOCK_ASSETS[2];
  const mobileAsset = BRAND_MOCK_ASSETS[3];

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      onLightboxChangeRef.current?.(false);
    };
  }, []);

  // Scroll-lock parity, focus capture/restoration, Escape & Tab focus trap
  useEffect(() => {
    const isOpen = lightboxAsset !== null;
    onLightboxChangeRef.current?.(isOpen);

    if (isOpen) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const rafId = requestAnimationFrame(() => {
        closeButtonRef.current?.focus({ preventScroll: true });
      });

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setLightboxAsset(null);
          return;
        }
        if (e.key === 'Tab' && dialogRef.current) {
          const focusables = Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
          );
          if (focusables.length === 0) {
            e.preventDefault();
            return;
          }
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', onKeyDown);
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('keydown', onKeyDown);
      };
    }

    if (previousFocusRef.current?.isConnected) {
      previousFocusRef.current.focus({ preventScroll: true });
      previousFocusRef.current = null;
    }
    return undefined;
  }, [lightboxAsset]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-brand-reveal]', {
          y: 26,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.to('[data-portrait-parallax]', {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-portrait-frame]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopySwatch = async (hex: string, name: string) => {
    try {
      await navigator.clipboard?.writeText(hex);
      setCopiedHex(hex);
      toast.success(pick(`Copied ${hex}`, `Tersalin ${hex}`), {
        description: `${name} brand token`,
      });
    } catch {
      toast.info(`${name}: ${hex}`);
    }

    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedHex(null);
      copyTimerRef.current = null;
    }, 1800);
  };

  return (
    <section
      id="identity"
      ref={sectionRef}
      aria-labelledby="identity-heading"
      className="surface-grain scroll-mt-20 relative bg-[#080D16] text-[#F3F6FA] arch-grid-dark border-t border-white/[0.06] overflow-x-clip py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-[#22D3EE]/[0.08] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-0 h-80 w-80 rounded-full bg-[#10B981]/[0.07] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-brand-reveal
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/[0.08] px-3.5 py-1 font-mono text-xs tracking-wider text-[#22D3EE]">
              <Fingerprint size={14} weight="bold" aria-hidden="true" />
              <span>
                {pick('03 // PERSONAL BRAND & VISUAL IDENTITY', '03 // PERSONAL BRAND & IDENTITAS VISUAL')}
              </span>
            </div>

            <h2
              id="identity-heading"
              className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F3F6FA] leading-[1.08]"
            >
              {pick('Signature craft behind the ', 'Identitas visual di balik ')}
              <span className="font-serif-editorial italic font-normal text-[#22D3EE]">
                {pick('personal mark', 'karya & profil')}
              </span>
              .
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#B6C2D2] leading-relaxed">
              {pick(
                `Portrait of ${PROFILE.fullName}, WebP-optimized studio environment visuals, and live design tokens powering ${PROFILE.brandMark}.`,
                `Potret asli ${PROFILE.fullName}, visual studio berformat WebP ringan, serta token desain hidup yang membentuk karakter ${PROFILE.brandMark}.`,
              )}
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start lg:self-end rounded-xl border border-white/[0.1] bg-[#0E1522]/90 px-4 py-2.5 font-mono text-[11px] text-[#CBD5E1]">
            <Sparkle size={14} weight="fill" className="text-[#22D3EE] shrink-0" aria-hidden="true" />
            <span>
              {pick('WebP Optimized • Click any frame to inspect', 'Aset WebP Ringan • Klik bingkai untuk perbesar')}
            </span>
          </div>
        </div>

        {/* Asymmetric Studio Branding Bento */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column (5 cols): Real Portrait of Rijal Umami */}
          <div data-brand-reveal className="lg:col-span-5 flex">
            <SpotlightCard
              as="article"
              variant="dark"
              accentColor={portraitAsset.accent}
              className="group flex w-full flex-col overflow-hidden rounded-3xl p-4 sm:p-5"
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                  <span className="text-[#22D3EE] font-semibold">{portraitAsset.code}</span>
                  <span className="rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-2.5 py-0.5 text-[10px] text-[#6EE7B7]">
                    {pick(portraitAsset.tag, portraitAsset.tagId)}
                  </span>
                </div>

                <button
                  type="button"
                  data-portrait-frame
                  onClick={() => setLightboxAsset(portraitAsset)}
                  aria-label={`Inspect ${portraitAsset.title}`}
                  className="cursor-pointer relative aspect-[3/3.9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070B12] text-left focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
                >
                  <img
                    data-portrait-parallax
                    src={portraitAsset.imageSrc}
                    alt={portraitAsset.imageAlt}
                    width={portraitAsset.width}
                    height={portraitAsset.height}
                    decoding="async"
                    loading="lazy"
                    fetchPriority="low"
                    className="h-[106%] w-full object-cover object-[50%_46%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/25 to-transparent"
                  />

                  <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#070B12]/70 text-[#F3F6FA] backdrop-blur-md transition-colors group-hover:border-[#22D3EE]/70 group-hover:text-[#22D3EE]">
                    <MagnifyingGlassPlus size={16} weight="bold" aria-hidden="true" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/35 bg-[#070B12]/82 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#22D3EE] backdrop-blur-md">
                      <span>R/</span>
                      <span className="text-[#F3F6FA]">{PROFILE.githubHandle}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-bold text-[#F3F6FA]">
                      {PROFILE.fullName}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                      {pick(portraitAsset.caption, portraitAsset.captionId)}
                    </p>
                  </div>
                </button>

                <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3 font-mono text-[11px] text-[#94A3B8]">
                  <span>{PROFILE.location}</span>
                  <span className="text-[#6EE7B7]">{PROFILE.brandMark}</span>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column (7 cols): Companion Studio Mocks + Live Brand System Kit */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div data-brand-reveal className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {[workspaceAsset, collateralAsset].map((asset) => (
                <SpotlightCard
                  key={asset.id}
                  as="article"
                  variant="dark"
                  accentColor={asset.accent}
                  className="group flex flex-col justify-between rounded-3xl p-4"
                >
                  <div className="flex flex-col gap-3.5">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                      <span style={{ color: asset.accent }} className="font-semibold">
                        {asset.code}
                      </span>
                      <span className="text-[#94A3B8]">{pick(asset.tag, asset.tagId)}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxAsset(asset)}
                      aria-label={`Inspect ${asset.title}`}
                      className="cursor-pointer relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070B12] text-left"
                    >
                      <img
                        src={asset.imageSrc}
                        alt={asset.imageAlt}
                        width={asset.width}
                        height={asset.height}
                        decoding="async"
                        loading="lazy"
                        fetchPriority="low"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12]/70 via-transparent to-transparent"
                      />
                      <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#070B12]/75 text-[#F3F6FA] backdrop-blur-md transition-colors group-hover:border-[#22D3EE]/70 group-hover:text-[#22D3EE]">
                        <MagnifyingGlassPlus size={14} weight="bold" aria-hidden="true" />
                      </span>
                    </button>

                    <div>
                      <h3 className="font-display text-base font-bold text-[#F3F6FA]">
                        {pick(asset.title, asset.titleId)}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#B6C2D2]">
                        {pick(asset.caption, asset.captionId)}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <div data-brand-reveal className="grid grid-cols-1 gap-6 sm:grid-cols-12">
              <SpotlightCard
                as="article"
                variant="dark"
                accentColor={mobileAsset.accent}
                className="group sm:col-span-5 flex flex-col justify-between rounded-3xl p-4"
              >
                <div className="flex h-full flex-col justify-between gap-3">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                    <span style={{ color: mobileAsset.accent }} className="font-semibold">
                      {mobileAsset.code}
                    </span>
                    <span className="text-[#94A3B8]">
                      {pick(mobileAsset.tag, mobileAsset.tagId)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxAsset(mobileAsset)}
                    aria-label={`Inspect ${mobileAsset.title}`}
                    className="cursor-pointer relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070B12]"
                  >
                    <img
                      src={mobileAsset.imageSrc}
                      alt={mobileAsset.imageAlt}
                      width={mobileAsset.width}
                      height={mobileAsset.height}
                      decoding="async"
                      loading="lazy"
                      fetchPriority="low"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#070B12]/75 text-[#F3F6FA] backdrop-blur-md transition-colors group-hover:border-[#FF6B4A]/70 group-hover:text-[#FF6B4A]">
                      <MagnifyingGlassPlus size={14} weight="bold" aria-hidden="true" />
                    </span>
                  </button>

                  <div>
                    <h3 className="font-display text-base font-bold text-[#F3F6FA]">
                      {pick(mobileAsset.title, mobileAsset.titleId)}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#B6C2D2]">
                      {pick(mobileAsset.caption, mobileAsset.captionId)}
                    </p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard
                variant="dark"
                accentColor="#22D3EE"
                className="sm:col-span-7 rounded-3xl p-5"
              >
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                        <Palette size={14} weight="duotone" aria-hidden="true" />
                        <span>{pick('Brand Color Tokens', 'Token Warna Brand')}</span>
                      </span>
                      <span className="font-mono text-[10px] text-[#94A3B8]">
                        {pick('Click to copy', 'Klik untuk salin')}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {BRAND_SWATCHES.map((swatch) => {
                        const isCopied = copiedHex === swatch.hex;
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            onClick={() => handleCopySwatch(swatch.hex, swatch.name)}
                            className="cursor-pointer group flex flex-col justify-between rounded-xl border border-white/10 bg-[#070B12] p-2.5 text-left transition-all hover:border-[#22D3EE]/55"
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span
                                className="h-5 w-5 rounded-md border border-white/15 shrink-0"
                                style={{ backgroundColor: swatch.hex }}
                                aria-hidden="true"
                              />
                              {isCopied ? (
                                <Check size={12} weight="bold" className="text-[#10B981]" aria-hidden="true" />
                              ) : (
                                <Copy
                                  size={11}
                                  className="text-[#64748B] transition-colors group-hover:text-[#22D3EE]"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <div className="mt-2 min-w-0">
                              <span className="block truncate font-mono text-[10px] font-semibold text-[#F3F6FA]">
                                {swatch.hex}
                              </span>
                              <span className="block truncate text-[10px] text-[#94A3B8]">
                                {swatch.name}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t border-white/[0.08] pt-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      <TextAa size={14} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                      <span>{pick('Personal Typography Voice', 'Tipografi Identitas')}</span>
                    </div>

                    <div className="mt-2.5 space-y-2">
                      {BRAND_TYPOGRAPHY.map((spec) => (
                        <div
                          key={spec.family}
                          className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#070B12]/70 px-3 py-2"
                        >
                          <span className={`text-sm text-[#F3F6FA] ${spec.fontClass}`}>
                            {spec.sample}
                          </span>
                          <span className="font-mono text-[10px] text-[#94A3B8]">
                            {spec.family}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal with Full Focus Trap & Lenis Scroll-Lock Parity */}
      <AnimatePresence>
        {lightboxAsset && (
          <motion.div
            key="brand-lightbox-backdrop"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={() => setLightboxAsset(null)}
            className="no-print fixed inset-0 z-[75] flex items-center justify-center bg-[#04070D]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              key="brand-lightbox-dialog"
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={lightboxAsset.title}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 400, damping: 32 }
              }
              className="w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#0B121E] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <span style={{ color: lightboxAsset.accent }} className="font-semibold">
                    {lightboxAsset.code}
                  </span>
                  <span className="text-slate-600">/</span>
                  <span className="text-[#F3F6FA]">
                    {pick(lightboxAsset.title, lightboxAsset.titleId)}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setLightboxAsset(null)}
                  aria-label="Close asset preview"
                  className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-slate-200 hover:border-[#22D3EE]/60 hover:text-white"
                >
                  <span>{pick('Close', 'Tutup')}</span>
                  <X size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="bg-[#070B12] p-4 sm:p-6 flex items-center justify-center">
                <img
                  src={lightboxAsset.imageSrc}
                  alt={lightboxAsset.imageAlt}
                  className="max-h-[60svh] w-auto rounded-2xl object-contain shadow-2xl"
                />
              </div>

              <div className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs sm:text-sm text-[#CBD5E1]">
                  {pick(lightboxAsset.caption, lightboxAsset.captionId)}
                </p>
                <span className="shrink-0 rounded-md border border-white/10 bg-[#070B12] px-2.5 py-1 font-mono text-[10px] text-[#94A3B8]">
                  {lightboxAsset.replaceHint}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  PaperPlaneTilt,
  Sparkle,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { LiveLocalClock } from './LiveLocalClock';
import { MagneticButton } from './MagneticButton';
import { SpotlightCard } from './SpotlightCard';

const PROJECT_SCOPES = [
  { en: 'Full-Stack Web / SaaS', id: 'Web Full-Stack / SaaS' },
  { en: 'Flutter / Mobile App', id: 'Aplikasi Mobile Flutter' },
  { en: 'Web + Mobile Suite', id: 'Paket Web + Mobile' },
  { en: 'UI System / Portfolio', id: 'Design System / Portofolio' },
] as const;

const TARGET_TIMELINES = [
  { en: 'Immediate / 2-4 Weeks', id: 'Segera / 2-4 Minggu' },
  { en: '1-3 Months', id: '1-3 Bulan' },
  { en: 'Ongoing Advisory', id: 'Kolaborasi Berkelanjutan' },
] as const;

async function copyTextSafely(value: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fallback below
    }
  }

  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }

  return false;
}

export function ContactSection() {
  const { pick } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [scopeIdx, setScopeIdx] = useState<number>(0);
  const [timelineIdx, setTimelineIdx] = useState<number>(1);
  const [senderName, setSenderName] = useState<string>('');
  const [senderContact, setSenderContact] = useState<string>('');
  const [contextNote, setContextNote] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');
  const [briefCopied, setBriefCopied] = useState<boolean>(false);
  const [emailCopied, setEmailCopied] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const briefTimerRef = useRef<number | null>(null);
  const emailTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (briefTimerRef.current !== null) window.clearTimeout(briefTimerRef.current);
      if (emailTimerRef.current !== null) window.clearTimeout(emailTimerRef.current);
    };
  }, []);

  const selectedScope = pick(PROJECT_SCOPES[scopeIdx].en, PROJECT_SCOPES[scopeIdx].id);
  const selectedTimeline = pick(TARGET_TIMELINES[timelineIdx].en, TARGET_TIMELINES[timelineIdx].id);

  const trimmedNote = contextNote.trim();
  const trimmedName = senderName.trim();
  const trimmedContact = senderContact.trim();

  const emailSubject = `[Project Brief] ${selectedScope} — ${selectedTimeline}`;
  const briefBody = [
    pick(`Hi ${PROFILE.fullName},`, `Halo ${PROFILE.fullName},`),
    '',
    pick(
      `I would like to discuss a ${selectedScope} engagement.`,
      `Saya ingin mendiskusikan kolaborasi ${selectedScope}.`,
    ),
    `${pick('Target timeline', 'Target waktu')}: ${selectedTimeline}`,
    trimmedName ? `${pick('From', 'Nama')}: ${trimmedName}` : null,
    trimmedContact ? `${pick('Reply to', 'Kontak balik')}: ${trimmedContact}` : null,
    trimmedNote
      ? `${pick('Context & goals', 'Konteks & tujuan')}: ${trimmedNote}`
      : pick(
          'Context & goals: Looking to scope architecture, milestones, and technical delivery.',
          'Konteks & tujuan: Ingin membahas arsitektur, milestone, dan eksekusi teknis.',
        ),
    '',
    pick('Best regards,', 'Terima kasih,'),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const fullBriefClipboard = `To: ${PROFILE.email}\nSubject: ${emailSubject}\n\n${briefBody}`;
  const mailtoHref = `${PROFILE.emailHref}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(briefBody)}`;
  const whatsappHref = `${PROFILE.whatsappUrlBase}?text=${encodeURIComponent(`${emailSubject}\n\n${briefBody}`)}`;

  const handleCopyBrief = async () => {
    const ok = await copyTextSafely(fullBriefClipboard);
    if (!ok) {
      toast.error(pick('Unable to copy brief automatically', 'Gagal menyalin brief otomatis'));
      return;
    }

    setBriefCopied(true);
    toast.success(pick('Project brief copied', 'Project brief berhasil disalin'), {
      description: `${selectedScope} • ${selectedTimeline}`,
    });
    if (briefTimerRef.current !== null) window.clearTimeout(briefTimerRef.current);
    briefTimerRef.current = window.setTimeout(() => {
      setBriefCopied(false);
      briefTimerRef.current = null;
    }, 2200);
  };

  const handleCopyEmail = async () => {
    const ok = await copyTextSafely(PROFILE.email);
    if (!ok) {
      toast.error(pick('Unable to copy email automatically', 'Gagal menyalin email otomatis'));
      return;
    }

    setEmailCopied(true);
    toast.success(pick('Email copied to clipboard', 'Email disalin ke clipboard'), {
      description: PROFILE.email,
    });
    if (emailTimerRef.current !== null) window.clearTimeout(emailTimerRef.current);
    emailTimerRef.current = window.setTimeout(() => {
      setEmailCopied(false);
      emailTimerRef.current = null;
    }, 2200);
  };

  const handleDirectSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!trimmedContact && !trimmedNote) {
      toast.error(
        pick(
          'Please include your reply email/WhatsApp or a short project note before direct submit.',
          'Isi Email/WhatsApp balik atau ringkasan kebutuhan proyek sebelum kirim langsung.',
        ),
      );
      return;
    }

    const endpoint =
      (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '/api/contact';

    setIsSubmitting(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          scope: selectedScope,
          timeline: selectedTimeline,
          name: trimmedName || 'Portfolio Visitor',
          contact: trimmedContact,
          note: trimmedNote,
          message: briefBody,
          website: honeypot,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; briefId?: string } | null;
      if (!res.ok || !data?.ok) throw new Error('Endpoint rejected request');

      const refId = data.briefId ?? 'EDGE-OK';
      setSubmittedRef(refId);
      toast.success(
        pick('Brief received via Cloudflare Edge!', 'Brief berhasil terkirim via Cloudflare Edge!'),
        { description: `Ref: ${refId}` },
      );
      setContextNote('');
      return;
    } catch {
      const copied = await copyTextSafely(fullBriefClipboard);
      if (copied) {
        setBriefCopied(true);
        toast.info(
          pick(
            'Offline fallback — brief copied to clipboard. Send via WhatsApp or Email.',
            'Mode cadangan — brief disalin ke clipboard. Kirim lewat WhatsApp atau Email.',
          ),
        );
      } else {
        window.location.href = mailtoHref;
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="surface-grain scroll-mt-20 relative bg-[#070B12] text-[#F3F6FA] arch-grid-dark border-t border-[#F3F6FA]/10 overflow-x-clip py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-[#22D3EE]/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-12 h-80 w-80 rounded-full bg-[#10B981]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* NestJS-inspired Inset Framed Light-Curtain Card (Bookend Closing) */}
        <div
          data-contact-curtain
          className="editorial-curtain-cyan editorial-grain-live rounded-[28px] border border-white/[0.12] p-6 sm:p-10 lg:p-12 shadow-[0_32px_84px_-28px_rgba(0,0,0,0.85)]"
        >
          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Channels + Live Local Clock */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#10B981]/30 bg-[#070B12] px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#10B981]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-[#10B981]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              {pick('10 // Initiate Project Brief', '10 // Mulai Diskusi Proyek')}
            </div>

            <h2
              id="contact-heading"
              className="mt-5 font-display text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl lg:text-5xl leading-[1.08]"
            >
              {pick("Let's build your next ", 'Mari bangun ')}
              <span className="font-serif-editorial italic font-normal text-[#22D3EE]">
                {pick('web or mobile product', 'produk web atau mobile Anda')}
              </span>
              .
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {pick(PROFILE.availability, PROFILE.availabilityId)}.{' '}
              {pick(
                'Configure a brief on the right and send via Email, WhatsApp, or direct copy.',
                'Susun brief di sebelah kanan lalu kirim langsung lewat Email, WhatsApp, atau salin teks.',
              )}
            </p>

            {/* Live Honest Local Time */}
            <div className="mt-5">
              <LiveLocalClock />
            </div>

            {/* Direct Contact & Profile Cards */}
            <div className="mt-6 flex flex-col gap-3.5">
              <SpotlightCard variant="dark" accentColor="#22D3EE" className="rounded-2xl p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#94A3B8]">
                      {pick('Direct Engineering Email', 'Email Langsung')}
                    </div>
                    <a
                      href={PROFILE.emailHref}
                      className="mt-1 inline-flex items-center gap-2 font-mono text-base font-semibold text-[#F3F6FA] hover:text-[#22D3EE] transition-colors"
                    >
                      <EnvelopeSimple size={18} className="text-[#22D3EE]" aria-hidden="true" />
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-[#F3F6FA]/15 bg-[#070B12] px-3.5 py-2 font-mono text-xs font-medium text-[#F3F6FA] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors"
                  >
                    {emailCopied ? (
                      <>
                        <Check size={14} weight="bold" className="text-[#10B981]" aria-hidden="true" />
                        <span>{pick('Copied', 'Disalin')}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>{pick('Copy Email', 'Salin Email')}</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-3 pt-3 border-t border-[#F3F6FA]/10 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#94A3B8]">
                  <span>
                    WhatsApp:{' '}
                    <a
                      href={PROFILE.whatsappUrlBase}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#6EE7B7] hover:underline"
                    >
                      {PROFILE.whatsappNumber}
                    </a>
                  </span>
                  <span className="text-[#CBD5E1]">{PROFILE.location}</span>
                </div>
              </SpotlightCard>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#F3F6FA]/12 bg-[#070B12] px-4 py-3.5 hover:border-[#22D3EE]/50 hover:-translate-y-0.5 transition-all"
                >
                  <span className="flex items-center gap-3">
                    <GithubLogo size={20} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-semibold text-[#F3F6FA]">GitHub</span>
                      <span className="block font-mono text-xs text-[#94A3B8]">
                        {PROFILE.githubHandle}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#94A3B8] group-hover:text-[#22D3EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#F3F6FA]/12 bg-[#070B12] px-4 py-3.5 hover:border-[#22D3EE]/50 hover:-translate-y-0.5 transition-all"
                >
                  <span className="flex items-center gap-3">
                    <LinkedinLogo size={20} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-semibold text-[#F3F6FA]">LinkedIn</span>
                      <span className="block font-mono text-xs text-[#94A3B8]">in/rija-dev</span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#94A3B8] group-hover:text-[#22D3EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Multi-Channel Interactive Project Brief Composer */}
          <div className="lg:col-span-7">
            <SpotlightCard
              variant="dark"
              accentColor="#22D3EE"
              className="rounded-2xl p-6 sm:p-8 bg-[#070B12]"
            >
              <form onSubmit={handleDirectSubmit}>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#F3F6FA]/10">
                  <div className="flex items-center gap-2.5">
                    <Sparkle size={18} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-[#F3F6FA]">
                      {pick('Multi-Channel Project Brief Composer', 'Penyusun Project Brief Multi-Kanal')}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#22D3EE]">
                    {pick('Edge API · WhatsApp · Email', 'Edge API · WhatsApp · Email')}
                  </span>
                </div>

                {/* Honeypot anti-bot field (hidden from human visitors & assistive tech) */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="brief-website-hp">Website</label>
                  <input
                    id="brief-website-hp"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Step 1: Project Scope */}
                <div className="mt-6">
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#CBD5E1]">
                    {pick('1. Select Project Scope', '1. Pilih Lingkup Proyek')}
                  </div>
                  <div
                    className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                    role="group"
                    aria-label="Project scope"
                  >
                    {PROJECT_SCOPES.map((scope, idx) => {
                      const isSelected = scopeIdx === idx;
                      return (
                        <button
                          key={scope.en}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setScopeIdx(idx)}
                          className={`relative cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors overflow-hidden ${
                            isSelected
                              ? 'border-[#22D3EE] text-[#F3F6FA]'
                              : 'border-[#F3F6FA]/12 bg-[#0E1522] text-[#CBD5E1] hover:border-[#F3F6FA]/30 hover:text-[#F3F6FA]'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="brief-scope-pill"
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0 }
                                  : { type: 'spring', stiffness: 420, damping: 34 }
                              }
                              className="absolute inset-0 bg-[#22D3EE]/14"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{pick(scope.en, scope.id)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Target Timeline */}
                <div className="mt-6">
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#CBD5E1]">
                    {pick('2. Target Timeline', '2. Target Waktu')}
                  </div>
                  <div
                    className="mt-3 flex flex-wrap gap-2.5"
                    role="group"
                    aria-label="Target timeline"
                  >
                    {TARGET_TIMELINES.map((timeline, idx) => {
                      const isSelected = timelineIdx === idx;
                      return (
                        <button
                          key={timeline.en}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setTimelineIdx(idx)}
                          className={`relative cursor-pointer rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors overflow-hidden ${
                            isSelected
                              ? 'border-[#10B981] text-[#F3F6FA]'
                              : 'border-[#F3F6FA]/12 bg-[#0E1522] text-[#CBD5E1] hover:border-[#F3F6FA]/30 hover:text-[#F3F6FA]'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="brief-timeline-pill"
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0 }
                                  : { type: 'spring', stiffness: 420, damping: 34 }
                              }
                              className="absolute inset-0 bg-[#10B981]/14"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{pick(timeline.en, timeline.id)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Optional Sender Info & Context */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-name-input"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#CBD5E1]"
                    >
                      {pick('Your Name', 'Nama Anda')}{' '}
                      <span className="text-[#94A3B8]">({pick('Optional', 'Opsional')})</span>
                    </label>
                    <input
                      id="brief-name-input"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      maxLength={80}
                      placeholder={pick('e.g., Nadia — Product Lead', 'mis., Budi — Founder')}
                      className="mt-2 w-full rounded-xl border border-[#F3F6FA]/15 bg-[#0E1522] px-3.5 py-2.5 text-sm text-[#F3F6FA] placeholder:text-[#94A3B8]/80 focus:border-[#22D3EE]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-contact-input"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#CBD5E1]"
                    >
                      {pick('Reply Email / WhatsApp', 'Email / WhatsApp Balik')}{' '}
                      <span className="text-[#94A3B8]">({pick('Optional', 'Opsional')})</span>
                    </label>
                    <input
                      id="brief-contact-input"
                      type="text"
                      value={senderContact}
                      onChange={(e) => setSenderContact(e.target.value)}
                      maxLength={100}
                      placeholder="you@company.com / +62..."
                      className="mt-2 w-full rounded-xl border border-[#F3F6FA]/15 bg-[#0E1522] px-3.5 py-2.5 text-sm text-[#F3F6FA] placeholder:text-[#94A3B8]/80 focus:border-[#22D3EE]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="brief-context-input"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#CBD5E1]"
                  >
                    {pick('3. Short Product Context', '3. Ringkasan Kebutuhan Proyek')}{' '}
                    <span className="text-[#94A3B8]">({pick('Optional', 'Opsional')})</span>
                  </label>
                  <input
                    id="brief-context-input"
                    type="text"
                    value={contextNote}
                    onChange={(event) => setContextNote(event.target.value)}
                    maxLength={180}
                    placeholder={pick(
                      'e.g., Multi-tenant SaaS dashboard in Go + Flutter companion app...',
                      'mis., Aplikasi web SaaS Go + aplikasi mobile Flutter untuk tim...',
                    )}
                    className="mt-2 w-full rounded-xl border border-[#F3F6FA]/15 bg-[#0E1522] px-4 py-3 text-sm text-[#F3F6FA] placeholder:text-[#94A3B8]/80 focus:border-[#22D3EE]"
                  />
                </div>

                {/* Live Generated Brief Preview */}
                <div className="mt-5 rounded-xl border border-[#F3F6FA]/12 bg-[#0E1522] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F3F6FA]/10 font-mono text-xs">
                    <span className="text-[#94A3B8]">
                      SUBJECT: <span className="text-[#22D3EE]">{emailSubject}</span>
                    </span>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#CBD5E1]">
                    {briefBody}
                  </pre>
                </div>

                {/* Multi-Channel Delivery Controls */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-sheen cursor-pointer inline-flex items-center gap-2 rounded-xl bg-[#22D3EE] px-4.5 py-3 text-sm font-semibold text-[#070B12] shadow-[0_10px_28px_rgba(34,211,238,0.28)] hover:bg-[#38E0F8] transition-colors disabled:opacity-60"
                  >
                    <PaperPlaneTilt size={17} weight="bold" aria-hidden="true" />
                    <span>
                      {isSubmitting
                        ? pick('Sending...', 'Mengirim...')
                        : pick('Send Brief Directly', 'Kirim Brief Langsung')}
                    </span>
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#10B981]/45 bg-[#10B981]/14 px-4.5 py-3 text-sm font-semibold text-[#6EE7B7] hover:bg-[#10B981]/24 transition-colors"
                  >
                    <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                    <span>{pick('WhatsApp Brief', 'Kirim WhatsApp')}</span>
                  </a>

                  <MagneticButton
                    as="a"
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-4 py-3 text-sm font-semibold text-[#22D3EE] hover:bg-[#22D3EE]/20 transition-colors"
                  >
                    <EnvelopeSimple size={16} weight="bold" aria-hidden="true" />
                    <span>{pick('Email App', 'Aplikasi Email')}</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-[#F3F6FA]/20 bg-[#0E1522] px-4 py-3 text-sm font-medium text-[#F3F6FA] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors"
                  >
                    {briefCopied ? (
                      <>
                        <Check size={16} weight="bold" className="text-[#10B981]" aria-hidden="true" />
                        <span>{pick('Brief Copied', 'Tersalin')}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} aria-hidden="true" />
                        <span>{pick('Copy Brief', 'Salin Brief')}</span>
                      </>
                    )}
                  </button>
                </div>

                {submittedRef && (
                  <div
                    role="status"
                    className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/12 px-4 py-2.5 font-mono text-xs text-[#6EE7B7]"
                  >
                    <span>
                      {pick(
                        'Brief recorded securely on Cloudflare Edge.',
                        'Brief tercatat aman di Cloudflare Edge.',
                      )}
                    </span>
                    <span className="font-semibold text-[#F3F6FA]">ID: {submittedRef}</span>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

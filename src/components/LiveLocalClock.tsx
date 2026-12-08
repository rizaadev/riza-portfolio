import { useEffect, useState } from 'react';
import { Clock } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';

interface ClockSnapshot {
  timeText: string;
  dayText: string;
  isActiveHours: boolean;
}

function readJakartaTime(lang: 'en' | 'id'): ClockSnapshot {
  const now = new Date();
  const timeFmt = new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const dayFmt = new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short',
  });
  const hourParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(now);
  const hourNum = Number(hourParts.find((p) => p.type === 'hour')?.value ?? 12);

  return {
    timeText: timeFmt.format(now).replace('.', ':'),
    dayText: dayFmt.format(now),
    isActiveHours: hourNum >= 8 && hourNum < 22,
  };
}

export function LiveLocalClock({ compact = false }: { compact?: boolean }) {
  const { lang, pick } = useLanguage();
  const [snap, setSnap] = useState<ClockSnapshot>(() => readJakartaTime(lang));

  useEffect(() => {
    setSnap(readJakartaTime(lang));
    const timer = window.setInterval(() => {
      setSnap(readJakartaTime(lang));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [lang]);

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0E1522] px-3 py-1.5 font-mono text-[11px] text-[#CBD5E1]">
        <Clock size={13} className="text-[#22D3EE]" aria-hidden="true" />
        <span className="tabular-nums text-[#F3F6FA] font-semibold">{snap.timeText} WIB</span>
        <span className="text-[#64748B]">•</span>
        <span className="text-[#94A3B8]">Lampung, ID</span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#070B12]/90 px-4 py-3.5">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#0E1522] text-[#22D3EE]">
          <Clock size={18} weight="duotone" aria-hidden="true" />
        </span>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
            {pick('Local Time • Lampung, ID', 'Waktu Lokal • Lampung, ID')}
          </p>
          <p className="mt-0.5 font-mono text-sm font-bold text-[#F3F6FA] tabular-nums">
            {snap.dayText}, {snap.timeText} WIB <span className="font-normal text-[#94A3B8]">(UTC+7)</span>
          </p>
        </div>
      </div>

      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold ${
          snap.isActiveHours
            ? 'border-[#10B981]/35 bg-[#10B981]/12 text-[#6EE7B7]'
            : 'border-white/15 bg-white/[0.04] text-[#CBD5E1]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            snap.isActiveHours ? 'bg-[#10B981]' : 'bg-[#94A3B8]'
          }`}
          aria-hidden="true"
        />
        <span>
          {snap.isActiveHours
            ? pick('Active Hours', 'Jam Aktif')
            : pick('Async Reply', 'Balasan Asinkron')}
        </span>
      </span>
    </div>
  );
}

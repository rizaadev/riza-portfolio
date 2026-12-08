import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Check, Code, Copy } from '@phosphor-icons/react';

interface CodeContractBlockProps {
  filename: string;
  language: string;
  code: string;
  summary?: string;
}

const TOKEN_REGEX =
  /(\/\/.*$|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b(?:export|interface|type|const|return|func|if|class|final|required|readonly|true|false|null|var|let|struct|package|import)\b|\b(?:string|number|boolean|String|DateTime|Map|Widget|BuildContext|Scaffold|Row|Expanded|http|ResponseWriter|Request|Handler|HandlerFunc|TenantRepository|NoteEntity|NoteDelta|ExamSubmission|NewsArticle|TenantResolution)\b|\b\d+\b)/g;

function highlightLine(line: string) {
  const parts: { text: string; className?: string }[] = [];
  let lastIndex = 0;

  for (const match of line.matchAll(TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      parts.push({ text: line.slice(lastIndex, idx) });
    }
    const token = match[0];
    let className = 'text-[#E2E8F0]';
    if (token.startsWith('//')) {
      className = 'text-[#64748B] italic';
    } else if (token.startsWith("'") || token.startsWith('"')) {
      className = 'text-[#6EE7B7]';
    } else if (/^\d+$/.test(token)) {
      className = 'text-[#FCA58A]';
    } else if (
      /^(export|interface|type|const|return|func|if|class|final|required|readonly|true|false|null|var|let|struct|package|import)$/.test(
        token,
      )
    ) {
      className = 'text-[#22D3EE]';
    } else {
      className = 'text-[#FDE68A]';
    }
    parts.push({ text: token, className });
    lastIndex = idx + token.length;
  }

  if (lastIndex < line.length) {
    parts.push({ text: line.slice(lastIndex) });
  }

  return parts.length > 0 ? parts : [{ text: line || ' ' }];
}

export function CodeContractBlock({
  filename,
  language,
  code,
  summary,
}: CodeContractBlockProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(code);
      setCopied(true);
      toast.success(`Copied ${filename}`, { description: `${language} contract snippet` });
    } catch {
      toast.info(`Code snippet: ${filename}`);
    }
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 1800);
  };

  const lines = code.split('\n');

  return (
    <div className="rounded-2xl border border-white/[0.11] bg-[#070B12] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0E1626] px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Code size={14} weight="bold" className="text-[#22D3EE] shrink-0" aria-hidden="true" />
          <span className="truncate font-mono text-xs font-medium text-[#F3F6FA]">{filename}</span>
          <span className="rounded border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#22D3EE]">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#070B12] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
        >
          {copied ? (
            <>
              <Check size={12} weight="bold" className="text-[#10B981]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {summary && (
        <p className="border-b border-white/[0.06] bg-[#0A101C] px-4 py-2 text-xs text-[#94A3B8]">
          {summary}
        </p>
      )}

      <div className="overflow-x-auto p-4 font-mono text-xs leading-6">
        {lines.map((line, i) => (
          <div key={i} className="flex items-start gap-4">
            <span className="w-5 shrink-0 select-none text-right text-[#475569] tabular-nums">
              {i + 1}
            </span>
            <code className="whitespace-pre text-[#E2E8F0]">
              {highlightLine(line).map((seg, j) => (
                <span key={j} className={seg.className}>
                  {seg.text}
                </span>
              ))}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
}

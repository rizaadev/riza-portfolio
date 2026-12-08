import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { toast } from 'sonner';
import { Check, Code, Copy } from '@phosphor-icons/react';

interface CodeHighlightBlockProps {
  filename: string;
  language: string;
  code: string;
  summary?: string;
}

const TOKEN_REGEX =
  /(\/\/.*$|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b(?:export|interface|readonly|type|const|let|var|func|return|if|class|final|required|this|new|true|false|null)\b|\b(?:string|number|boolean|void|error|Widget|BuildContext|DateTime|String|Map|Scaffold|Row|Expanded|http|ResponseWriter|Request|Handler|TenantRepository|NoteEntity|ExamSubmission|NewsArticle)\b|\b\d+(?:\.\d+)?\b)/gm;

function highlightLine(line: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(TOKEN_REGEX.source, 'g');

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = 'text-[#E2E8F0]';
    if (token.startsWith('//')) {
      cls = 'text-[#64748B] italic';
    } else if (token.startsWith("'") || token.startsWith('"')) {
      cls = 'text-[#6EE7B7]';
    } else if (/^\d/.test(token) || token === 'true' || token === 'false' || token === 'null') {
      cls = 'text-[#FF8A70]';
    } else if (
      /^(export|interface|readonly|type|const|let|var|func|return|if|class|final|required|this|new)$/.test(
        token,
      )
    ) {
      cls = 'text-[#22D3EE] font-semibold';
    } else {
      cls = 'text-[#7DD3FC]';
    }

    parts.push(
      <span key={`${match.index}-${token}`} className={cls}>
        {token}
      </span>,
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : [' '];
}

export function CodeHighlightBlock({
  filename,
  language,
  code,
  summary,
}: CodeHighlightBlockProps) {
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
      toast.success(`Copied ${filename}`);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 1800);
    } catch {
      toast.info('Copy blocked in this browser context');
    }
  };

  const lines = code.split('\n');

  return (
    <div className="rounded-2xl border border-white/[0.11] bg-[#070B12] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0D1422] px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Code size={14} weight="bold" className="text-[#22D3EE] shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-[#F3F6FA] truncate">{filename}</span>
          <span className="rounded bg-[#22D3EE]/15 border border-[#22D3EE]/30 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#22D3EE]">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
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
        <div className="border-b border-white/[0.06] bg-[#0A101B] px-4 py-2 text-xs text-[#94A3B8]">
          {summary}
        </div>
      )}

      <div className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
        <pre className="m-0">
          <code>
            {lines.map((line, idx) => (
              <div key={`${idx}-${line.slice(0, 12)}`} className="flex items-start gap-4">
                <span className="w-5 shrink-0 select-none text-right text-[#475569] tabular-nums">
                  {idx + 1}
                </span>
                <span className="whitespace-pre text-[#E2E8F0]">{highlightLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

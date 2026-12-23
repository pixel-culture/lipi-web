import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, Warning } from '@phosphor-icons/react';

let lastAnnouncedMessage = '';

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

interface CopyButtonProps {
  targetId: string;
  label: string;
  ariaLabel: string;
  variant?: 'lime' | 'cream' | 'ink';
}

export function CopyButton({
  targetId,
  label,
  ariaLabel,
  variant = 'lime',
}: CopyButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [liveText, setLiveText] = useState('');

  const report = useCallback((ok: boolean) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    const base = ok ? 'Copied' : 'Copy failed';
    const nextMessage = base === lastAnnouncedMessage ? base + '\u00A0' : base;
    lastAnnouncedMessage = nextMessage;

    setStatus(ok ? 'copied' : 'failed');
    setLiveText('');
    window.requestAnimationFrame(() => {
      setLiveText(nextMessage);
    });

    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setLiveText('');
      timerRef.current = null;
    }, 2000);
  }, []);

  const performCopy = useCallback(async () => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const text =
      target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
        ? target.value
        : (target.innerText || target.textContent || '').trim();
    if (!text) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else if (!legacyCopy(text)) {
        throw new Error('Copy unavailable');
      }
      report(true);
    } catch {
      try {
        if (legacyCopy(text)) {
          report(true);
          return;
        }
      } catch {
        // Fall through to failure feedback
      }
      report(false);
    }
  }, [report, targetId]);

  // Invoker Commands API (Baseline Newly available) with clean fallback
  useEffect(() => {
    const button = buttonRef.current;
    const target = document.getElementById(targetId);
    if (!button || !target) return;

    if ('CommandEvent' in window) {
      const onCommand = (event: Event) => {
        const ce = event as Event & { command?: string; source?: Element | null };
        if (ce.command === '--copy-lipi' && ce.source === button) {
          void performCopy();
        }
      };
      target.addEventListener('command', onCommand);
      return () => target.removeEventListener('command', onCommand);
    }
    return undefined;
  }, [performCopy, targetId]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    if (!('CommandEvent' in window)) {
      void performCopy();
    }
  };

  const paletteClass =
    variant === 'lime'
      ? 'bg-lime text-ink border-ink'
      : variant === 'cream'
        ? 'bg-cream text-ink border-ink'
        : 'bg-ink text-lime border-lime';

  return (
    <span className="relative inline-flex shrink-0 items-center">
      <button
        ref={buttonRef}
        type="button"
        {...({ command: '--copy-lipi', commandfor: targetId } as Record<string, string>)}
        onClick={handleClick}
        aria-label={ariaLabel}
        data-copied={status === 'copied' ? '' : undefined}
        data-failed={status === 'failed' ? '' : undefined}
        className={`copy-trigger lipi-btn inline-flex min-h-10 min-w-10 cursor-pointer items-center gap-1.5 rounded-lg border-2 px-3 py-1.5 text-sm font-bold whitespace-nowrap ${paletteClass}`}
      >
        {status === 'copied' ? (
          <Check size={16} weight="bold" aria-hidden="true" />
        ) : status === 'failed' ? (
          <Warning size={16} weight="bold" aria-hidden="true" />
        ) : (
          <Copy size={16} weight="bold" aria-hidden="true" />
        )}
        <span>{status === 'copied' ? 'Copied' : status === 'failed' ? 'Retry' : label}</span>
      </button>
      <span
        role="status"
        className="copy-tip pointer-events-none absolute -top-9 right-0 z-20 rounded-md border-2 border-ink bg-cream px-2 py-0.5 text-xs font-bold text-ink whitespace-nowrap"
      >
        {liveText}
      </span>
    </span>
  );
}

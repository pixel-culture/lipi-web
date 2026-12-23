import { useState } from 'react';
import { playKeyClick } from '../lib/synthSfx';

// Exact Indian lakh/crore grouping and PIN validation from lipi-figma/src/lib/format.ts
function formatIndianNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (!digits) return '0';
  const cleaned = digits.replace(/^0+(?=\d)/, '');
  if (cleaned.length <= 3) return cleaned;
  const lastThree = cleaned.slice(-3);
  let rest = cleaned.slice(0, -3);
  const groups: string[] = [];
  while (rest.length > 2) {
    groups.unshift(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  if (rest.length > 0) groups.unshift(rest);
  return groups.join(',') + ',' + lastThree;
}

function formatWesternNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (!digits) return '0';
  const cleaned = digits.replace(/^0+(?=\d)/, '');
  return cleaned.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function isValidPin(pin: string): boolean {
  return /^[1-9][0-9]{5}$/.test(pin);
}

const PRESETS = ['1299', '45000', '129999', '12345678'];

export function IndianFormatLab() {
  const [amountInput, setAmountInput] = useState('129999');
  const [pinInput, setPinInput] = useState('110085');

  const digits = amountInput.replace(/\D/g, '').slice(0, 11) || '0';
  const pinClean = pinInput.replace(/\D/g, '').slice(0, 6);
  const pinValid = isValidPin(pinClean);

  return (
    <div className="grid grid-cols-1 gap-8 border-t-2 border-ink pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h3 className="text-xl font-semibold text-ink sm:text-2xl">
            Indian lakh and crore grouping
          </h3>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  playKeyClick('tick');
                  setAmountInput(p);
                }}
                className={`h-8 cursor-pointer rounded-full border-2 border-ink px-3 font-mono text-xs font-medium tabular-nums transition-colors duration-150 ${
                  digits === p ? 'bg-ink text-lime' : 'bg-cream text-ink hover:bg-lime/50'
                }`}
              >
                ₹{formatIndianNumber(p)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[0.85fr_1.15fr] sm:items-stretch">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="lipi-amount-input"
              className="text-xs font-medium text-ink/75"
            >
              Rupee amount
            </label>
            <input
              id="lipi-amount-input"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value.replace(/[^\d]/g, '').slice(0, 11))}
              placeholder="129999"
              className="h-14 w-full rounded-xl border-2 border-ink bg-cream px-4 font-mono text-xl font-semibold text-ink tabular-nums"
            />
          </div>

          <div className="grid grid-cols-2 divide-x-2 divide-ink overflow-hidden rounded-xl border-2 border-ink">
            <div className="flex flex-col justify-center bg-cream px-4 py-3">
              <p className="text-xs font-medium text-ink/65">Western grouping</p>
              <p className="mt-1 truncate font-mono text-lg font-medium text-ink/65 line-through tabular-nums sm:text-xl">
                {formatWesternNumber(digits)}
              </p>
            </div>
            <div className="flex flex-col justify-center bg-lime px-4 py-3">
              <p className="text-xs font-medium text-ink">Indian grouping</p>
              <p
                aria-live="polite"
                className="mt-1 truncate font-mono text-lg font-semibold text-ink tabular-nums sm:text-xl"
              >
                ₹{formatIndianNumber(digits)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 border-t-2 border-ink/20 pt-6 lg:border-t-0 lg:border-l-2 lg:border-ink lg:pt-0 lg:pl-8">
        <div className="space-y-2">
          <label
            htmlFor="lipi-pin-input"
            className="block text-xs font-medium text-ink/75"
          >
            6-digit PIN format check
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <input
              id="lipi-pin-input"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              maxLength={6}
              value={pinClean}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="110085"
              className="h-12 w-36 rounded-xl border-2 border-ink bg-cream px-4 font-mono text-lg font-semibold tracking-wider text-ink tabular-nums"
            />
            <span
              role="status"
              className={`rounded-full border-2 border-ink px-3 py-1 text-xs font-semibold ${
                pinValid ? 'bg-mascot-green text-ink' : 'bg-marigold text-ink'
              }`}
            >
              {pinValid ? 'Valid format' : 'Must be 6 digits starting 1-9'}
            </span>
          </div>
        </div>

        <p className="text-sm text-ink/80">
          Uses <code translate="no" className="font-mono text-xs text-violet">format.ts</code> rules for day-first dates (<span className="font-mono tabular-nums">24/12/2026</span>) and <span className="font-mono tabular-nums">+91</span> mobile numbers.
        </p>
      </div>
    </div>
  );
}

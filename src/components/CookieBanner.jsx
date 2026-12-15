import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { useChaos } from '../lib/chaos.jsx';
import { pick } from '../lib/cx.js';
import { Btn, Toggle } from './ui.jsx';

const BITES = [
  { cx: 92, cy: 22, r: 16 },
  { cx: 96, cy: 60, r: 14 },
  { cx: 22, cy: 94, r: 15 },
  { cx: 66, cy: 100, r: 13 },
];

const FORTUNES = [
  'You will click something you regret. Soon.',
  'A tiny button will appear when you least expect it.',
  'Your aura will be reviewed. Results: pending.',
  'The penguin knows where you live. He does not care.',
];

const OPTIONS = [
  {
    id: 'chip',
    label: 'Chocolate chip',
    note: 'essential',
    on: 'Chocolate chip enabled. As nature intended.',
    off: 'You turned off the essential cookie. Bold. Respect.',
  },
  {
    id: 'oat',
    label: 'Oatmeal raisin',
    note: 'nobody asked',
    on: 'Nobody has ever turned this on. You are the first.',
    off: 'Correct decision. Oatmeal raisin has been notified.',
  },
  {
    id: 'track',
    label: 'Tracking cookies',
    note: 'we have none, we just like toggles',
    on: 'Now tracking: 0 things. Toggle enjoyed.',
    off: 'Still tracking 0 things. Thanks for checking.',
  },
  { id: 'fortune', label: 'Fortune cookies', note: 'future unclear', on: null, off: 'Future cancelled. Refunds unavailable.' },
];

function Cookie({ bites }) {
  const maskId = `bite-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <motion.svg
      viewBox="0 0 120 120"
      aria-hidden
      className="size-20 shrink-0 sm:size-24"
      animate={{ rotate: [0, -6, 4, 0] }}
      transition={{ duration: 0.6 }}
      key={bites}
    >
      <defs>
        <mask id={maskId}>
          <rect width="120" height="120" fill="white" />
          {BITES.slice(0, bites).map((b) => (
            <g key={`${b.cx}-${b.cy}`}>
              <circle cx={b.cx} cy={b.cy} r={b.r} fill="black" />
              <circle cx={b.cx - b.r * 0.6} cy={b.cy + b.r * 0.55} r={b.r * 0.55} fill="black" />
            </g>
          ))}
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <circle cx="60" cy="60" r="52" className="fill-lemon stroke-ink" strokeWidth="5" />
        <circle cx="60" cy="60" r="40" className="fill-none stroke-ink/15" strokeWidth="3" strokeDasharray="4 10" />
        {[
          [40, 38, 7], [70, 34, 6], [84, 64, 7], [52, 66, 8], [36, 86, 6], [70, 88, 7], [28, 58, 5],
        ].map(([x, y, r]) => (
          <path
            key={`${x}-${y}`}
            d={`M${x - r} ${y}c1-${r} ${2 * r - 2}-${r} ${2 * r} 0s-${r} ${r + 1}-${2 * r} 0z`}
            className="fill-ink"
          />
        ))}
      </g>
    </motion.svg>
  );
}

export default function CookieBanner() {
  const { notify, react, grin, discover } = useChaos();
  const [view, setView] = useState('hidden'); // hidden | main | custom | closed
  const [bites, setBites] = useState(0);
  const [prefs, setPrefs] = useState({ chip: true, oat: false, track: false, fortune: false });

  useEffect(() => {
    const t = setTimeout(() => setView('main'), 2200);
    return () => clearTimeout(t);
  }, []);

  const bite = () => setBites((b) => Math.min(BITES.length, b + 1));
  const close = () => setView('closed');

  const accept = () => {
    bite();
    react('BRO ACCEPTED ALL COOKIES WITHOUT READING. HISTORIC.', { sub: 'Money follows, maaa brothaaa.' });
    discover('cookies');
    close();
  };

  const reject = () => {
    close();
    notify({ title: 'Rejected.', body: 'The cookies are crying in the kitchen. Your choice was respected.', tone: 'warn' });
    discover('cookies');
  };

  const later = () => {
    close();
    notify({ title: 'Ignoring us?', body: "Fine. That works too. We don't even have cookies.", tone: 'info' });
  };

  const toggle = (opt, value) => {
    bite();
    setPrefs((p) => ({ ...p, [opt.id]: value }));
    const body = opt.id === 'fortune' && value ? pick(FORTUNES) : value ? opt.on : opt.off;
    notify({ title: opt.label, body, tone: opt.id === 'fortune' && value ? 'meme' : 'info' });
  };

  const save = () => {
    notify({ title: 'Preferences saved. To nowhere.', body: 'Cookies do not exist here, but your choices were beautiful.', tone: 'success' });
    grin('He respects your cookie choices.');
    discover('cookies');
    close();
  };

  const open = view === 'main' || view === 'custom';

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          key="cookie-banner"
          aria-label="Cookie banner"
          initial={{ y: 160, rotate: -6, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: 180, rotate: 8, opacity: 0, transition: { duration: 0.3 } }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="fixed inset-x-3 bottom-3 z-50 rounded-blob border-3 border-ink bg-paper p-4 text-ink shadow-toon-lg sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[26rem] sm:p-5"
        >
          <button
            type="button"
            onClick={later}
            aria-label="Decide later"
            className="absolute right-3 top-3 grid size-8 place-items-center rounded-full border-2 border-ink bg-paper transition-transform hover:rotate-90"
          >
            <X className="size-4" strokeWidth={3} aria-hidden />
          </button>

          <div className="flex items-start gap-4 pr-8">
            <Cookie bites={bites} />
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-extrabold leading-none tracking-tight">Cookies?</h2>
              <p className="mt-2 text-sm leading-snug">
                We don&apos;t actually use cookies. We just wanted a banner.
              </p>
              <p className="mt-1 font-hand text-lg leading-tight text-ink-soft">every premium website has one</p>
            </div>
          </div>

          <AnimatePresence initial={false} mode="wait">
            {view === 'custom' ? (
              <motion.div
                key="custom"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <ul className="mt-4 grid gap-3 rounded-blob-sm border-3 border-ink bg-paper-2 p-3">
                  {OPTIONS.map((opt) => (
                    <li key={opt.id}>
                      <Toggle
                        checked={prefs[opt.id]}
                        onChange={(v) => toggle(opt, v)}
                        label={
                          <span className="leading-tight">
                            {opt.label} <span className="font-hand text-lg font-normal text-ink-soft">({opt.note})</span>
                          </span>
                        }
                      />
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap gap-2 [&>*]:flex-1">
            {view === 'custom' ? (
              <>
                <Btn tone="paper" size="sm" icon={ArrowLeft} onClick={() => setView('main')} className="px-2">
                  Back
                </Btn>
                <Btn tone="tomato" size="sm" onClick={reject} className="px-2">
                  Reject All
                </Btn>
                <Btn tone="mint" size="sm" onClick={save} className="px-2">
                  Save
                </Btn>
              </>
            ) : (
              <>
                <Btn tone="mint" size="sm" onClick={accept} className="px-2">
                  Accept All
                </Btn>
                <Btn tone="tomato" size="sm" onClick={reject} className="px-2">
                  Reject All
                </Btn>
                <Btn
                  tone="paper"
                  size="sm"
                  onClick={() => {
                    bite();
                    setView('custom');
                  }}
                  className="px-2"
                >
                  Customize
                </Btn>
              </>
            )}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

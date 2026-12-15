// StayHome: the navbar's "Home" link lands here. Cozy house, good reasons, a button that sends you to the top.
import { motion, useReducedMotion } from 'framer-motion';
import { Home } from 'lucide-react';
import { useState } from 'react';
import { Btn, Section, Sticker } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';
import { SECTIONS } from '../lib/config.js';
import { cx } from '../lib/cx.js';

const REASONS = [
  'Home had snacks.',
  'Home never asked you to confirm a password before showing the password field.',
  'Home Wi-Fi is just as bad, but you are wearing pyjamas.',
  'At home, nobody tilts the headings.',
  'No penguin at home walks away from you mid-sentence.',
  'Home has no cookie banner. Only actual cookies.',
];

function House() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <svg viewBox="0 0 260 220" className="w-full" role="img" aria-label="A cozy cartoon house with the lights on">
        {/* smoke */}
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={188 + i * 4}
            cy={30}
            r={7 + i * 2}
            className="fill-paper stroke-ink"
            strokeWidth="3"
            initial={{ y: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { y: [0, -26], opacity: [0, 1, 0] }}
            transition={{ duration: 2.6, repeat: reduce ? 0 : Infinity, delay: i * 0.8, ease: 'easeOut' }}
          />
        ))}
        <rect x="30" y="196" width="210" height="10" rx="5" className="fill-mint stroke-ink" strokeWidth="3.5" />
        <rect x="172" y="46" width="28" height="44" className="fill-bubble stroke-ink" strokeWidth="3.5" strokeLinejoin="round" />
        <rect x="46" y="94" width="168" height="104" className="fill-lemon stroke-ink" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M30 98L130 26L230 98Z" className="fill-tomato stroke-ink" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="130" cy="70" r="12" className="fill-paper stroke-ink" strokeWidth="3.5" />
        <rect x="108" y="138" width="44" height="60" rx="22" ry="22" className="fill-grape stroke-ink" strokeWidth="3.5" />
        <circle cx="142" cy="170" r="3.5" className="fill-lemon stroke-ink" strokeWidth="2" />
        <rect x="62" y="122" width="34" height="34" rx="4" className="fill-sky stroke-ink" strokeWidth="3.5" />
        <path d="M79 122v34M62 139h34" className="stroke-ink" strokeWidth="3" />
        <rect x="164" y="122" width="34" height="34" rx="4" className="fill-sky stroke-ink" strokeWidth="3.5" />
        <path d="M181 122v34M164 139h34" className="stroke-ink" strokeWidth="3" />
        <path d="M70 196c6-14 14-14 20 0M214 196c4-10 10-10 14 0" fill="none" className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="absolute -right-1 top-6 sm:-right-4">
        <Sticker tone="bubble" rotate={7}>
          you were here
        </Sticker>
      </div>
    </div>
  );
}

export default function StayHome() {
  const { goSection, notify, react, play } = useChaos();
  const [agreed, setAgreed] = useState(() => new Set());

  const toggle = (i) => {
    const next = new Set(agreed);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    play('pop');
    setAgreed(next);
    if (next.size === REASONS.length && !agreed.has(i)) {
      react('You agree with all of it.', { sub: 'And yet, you are still here.' });
    }
  };

  return (
    <Section
      id={SECTIONS.stayHome}
      tone="sky"
      kicker="a gentle reminder"
      title="Why you should have stayed home"
      className="border-y-3 border-ink"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <House />
          <p className="mt-4 text-center font-hand text-2xl leading-none">
            {agreed.size}/{REASONS.length} reasons agreed with
          </p>
        </div>
        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {REASONS.map((r, i) => {
              const on = agreed.has(i);
              return (
                <li key={r}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(i)}
                    className={cx(
                      'relative flex h-full w-full items-start gap-3 rounded-blob-sm border-3 border-ink p-4 text-left font-bold leading-snug shadow-toon-sm',
                      'transition-[translate,box-shadow,background-color] duration-150 ease-spring hover:-translate-y-0.5 hover:shadow-toon active:translate-y-0.5 active:shadow-none',
                      on ? 'bg-mint' : 'bg-paper',
                    )}
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border-3 border-ink bg-lemon font-display text-sm font-extrabold leading-none">
                      {i + 1}
                    </span>
                    <span>{r}</span>
                    {on && (
                      <motion.span
                        initial={{ scale: 2, opacity: 0, rotate: -20 }}
                        animate={{ scale: 1, opacity: 1, rotate: -8 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                        className="absolute -right-2 -top-3 rounded-md border-2 border-ink bg-tomato px-1.5 font-display text-xs font-extrabold uppercase leading-5"
                      >
                        agreed
                      </motion.span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Btn
              tone="lemon"
              size="lg"
              icon={Home}
              onClick={() => {
                notify({ title: 'Going back home...', body: 'Home is the top of this page. Welcome back.', tone: 'info' });
                goSection(SECTIONS.hero);
              }}
            >
              Go back home
            </Btn>
            <span className="font-hand text-2xl leading-none">(it is the same page. we know.)</span>
          </div>
        </div>
      </div>
    </Section>
  );
}

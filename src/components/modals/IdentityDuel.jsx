// "Washington vs Ezhuthachan": a completely unnecessary identity check where you always lose.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw, Trophy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useChaos } from '../../lib/chaos.jsx';
import { cx } from '../../lib/cx.js';
import { Btn, Modal, Sparkle } from '../ui.jsx';

const COMMENTARY = [
  'Washington takes an early lead in the comment section!',
  'Kerala has entered the chat.',
  'A Malayali uncle just posted 400 comments from one account.',
  'Ezhuthachan answers with a 16th-century diss track.',
  'The judges are scrolling. Slowly.',
];

const fmt = (n) => n.toLocaleString('en-IN');

function Monument() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="h-24 w-auto sm:h-28">
      <path d="M52 22l8-14 8 14v74H52z" className="fill-paper stroke-ink" strokeWidth="4" strokeLinejoin="round" />
      <path d="M38 96h44v12H38z" className="fill-sky stroke-ink" strokeWidth="4" strokeLinejoin="round" />
      <rect x="57" y="30" width="6" height="6" className="fill-ink" />
      {[[20, 30], [98, 24], [92, 62], [24, 70]].map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - 7}l2 5 6 .5-4.5 4 1.5 6-5-3-5 3 1.5-6-4.5-4 6-.5z`}
          className="fill-lemon stroke-ink"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/** Ezhuthachan's works are "kilippattu": songs told by a parrot. So: a parrot on a palm-leaf manuscript. */
function Parrot() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="h-24 w-auto sm:h-28">
      <rect x="14" y="88" width="92" height="16" rx="5" className="fill-lemon stroke-ink" strokeWidth="4" />
      <path d="M22 96h76" className="stroke-ink" strokeWidth="2" strokeDasharray="5 5" />
      <path
        d="M58 86c-18-4-24-22-16-40 6-14 22-22 34-16 12 6 12 22 4 34-6 10-12 18-22 22z"
        className="fill-mint stroke-ink"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M64 40c4-10 16-14 24-8 4 4 2 10-4 10l-8 2z" className="fill-tomato stroke-ink" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="66" cy="34" r="3.5" className="fill-ink" />
      <path d="M48 58c-10 8-16 18-14 28 10-4 16-12 18-22" className="fill-mint stroke-ink" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

function Confetti({ calm }) {
  if (calm) return null;
  const tones = ['fill-tomato', 'fill-lemon', 'fill-mint', 'fill-sky', 'fill-lilac', 'fill-bubble'];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 26 }, (_, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 10 10"
          className="absolute size-3"
          style={{ left: `${(i * 37) % 100}%`, top: -16 }}
          initial={{ y: -20, rotate: 0 }}
          animate={{ y: 620, rotate: 360 + i * 40, x: (i % 2 ? 1 : -1) * (10 + (i % 5) * 8) }}
          transition={{ duration: 1.6 + (i % 5) * 0.25, delay: (i % 7) * 0.08, ease: 'easeIn' }}
        >
          <rect width="10" height="6" className={cx(tones[i % tones.length], 'stroke-ink')} strokeWidth="1.2" />
        </motion.svg>
      ))}
    </div>
  );
}

function Stamp({ children, tone = 'lemon' }) {
  return (
    <motion.p
      initial={{ scale: 2.6, rotate: -14, opacity: 0 }}
      animate={{ scale: 1, rotate: -4, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 15 }}
      className={cx(
        'mx-auto w-fit max-w-full break-words rounded-blob border-3 border-ink px-4 py-3 text-center font-display text-[1.6rem] font-extrabold uppercase leading-[0.95] tracking-tight text-ink shadow-toon-lg min-[400px]:text-4xl sm:px-6 sm:text-6xl',
        tone === 'lemon' ? 'bg-lemon' : 'bg-sky',
      )}
    >
      {children}
    </motion.p>
  );
}

function Scoreboard({ running }) {
  const [base, setBase] = useState(1204001);
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setBase((b) => Math.min(1204066, b + 11)), 40);
    return () => clearInterval(id);
  }, [running]);
  const final = !running;
  const wash = final ? 1204067 : base;
  const ezhu = final ? 1204068 : base + 1;
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-blob-sm border-3 border-ink bg-ink text-paper">
      {[
        ['Washington', wash, 'text-sky'],
        ['Ezhuthachan', ezhu, 'text-lemon'],
      ].map(([name, n, tone], i) => (
        <div key={name} className={cx('min-w-0 p-3 text-center sm:p-4', i === 0 && 'border-r-3 border-ink')}>
          <p className="truncate text-[0.7rem] font-extrabold uppercase tracking-wide text-paper/70 sm:text-xs">{name}</p>
          <p className={cx('font-display text-xl font-extrabold tabular-nums sm:text-3xl', tone)}>{fmt(n)}</p>
          <p className="text-[0.7rem] text-paper/60">comments</p>
        </div>
      ))}
    </div>
  );
}

export default function IdentityDuel() {
  const { flags, setFlag, route, grin, discover, play } = useChaos();
  const calm = useReducedMotion();
  const open = Boolean(flags.duelOpen);
  const [phase, setPhase] = useState('choose'); // choose | judging | verdict
  const [choice, setChoice] = useState(null);
  const [step, setStep] = useState(0); // 0 = first verdict, 1 = correction (Ezhuthachan pick only)
  const [line, setLine] = useState(0);
  const timers = useRef([]);
  const live = useRef({ flags, route });
  useEffect(() => {
    live.current = { flags, route };
  });

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  // Auto-open once, ~25 s in, unless something else is already in the user's face.
  useEffect(() => {
    let tries = 0;
    let t;
    const attempt = () => {
      const { flags: f, route: r } = live.current;
      if (f.duelShown) return;
      if (r === 'home' && !f.premiumOpen && !f.duelOpen) setFlag('duelOpen', true);
      else if (tries++ < 4) t = setTimeout(attempt, 15000);
    };
    t = setTimeout(attempt, 25000);
    return () => clearTimeout(t);
  }, [setFlag]);

  useEffect(() => {
    if (open) setFlag('duelShown', true);
  }, [open, setFlag]);

  useEffect(() => {
    if (phase !== 'judging') return undefined;
    const id = setInterval(() => setLine((l) => (l + 1) % COMMENTARY.length), 520);
    return () => clearInterval(id);
  }, [phase]);

  const restart = () => {
    clearTimers();
    setPhase('choose');
    setChoice(null);
    setStep(0);
  };

  const close = () => {
    setFlag('duelOpen', false);
    restart();
  };

  const decide = (who) => {
    clearTimers();
    setChoice(who);
    setStep(0);
    setLine(0);
    setPhase('judging');
    play('drum');
    const judging = calm ? 400 : 2300;
    timers.current.push(
      setTimeout(() => {
        setPhase('verdict');
        play('tada');
        if (who !== 'ezhuthachan') {
          discover('duel');
          grin('He knew Ezhuthachan would win.');
        }
      }, judging),
    );
    if (who === 'ezhuthachan') {
      timers.current.push(
        setTimeout(() => {
          setStep(1);
          play('honk');
          discover('duel');
          grin('He knew. He always knew.');
        }, judging + 1300),
      );
    }
  };

  const showCorrection = choice === 'ezhuthachan' && step === 0;

  return (
    <Modal open={open} onClose={close} tone="night" size="xl" title="Completely unnecessary identity verification">
      <div className="relative">
        <AnimatePresence mode="wait">
          {phase === 'choose' && (
            <motion.div key="choose" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <p className="max-w-xl text-paper/80">
                Before you continue, the comment section needs to know which side you are on. This affects nothing.
              </p>
              <div className="relative mt-6 grid gap-4 sm:grid-cols-2 sm:gap-8">
                {[
                  { id: 'washington', name: 'WASHINGTON', tone: 'bg-sky', art: <Monument />, blurb: 'The original comment-section chant.' },
                  { id: 'ezhuthachan', name: 'EZHUTHACHAN', tone: 'bg-mint', art: <Parrot />, blurb: 'Father of modern Malayalam. Undefeated.' },
                ].map((c, i) => (
                  <motion.button
                    key={c.id}
                    type="button"
                    onClick={() => decide(c.id)}
                    whileHover={{ y: -6, rotate: i ? 1.5 : -1.5 }}
                    whileTap={{ scale: 0.97 }}
                    className={cx(
                      'flex min-w-0 flex-col items-center gap-3 rounded-blob border-3 border-ink p-5 text-center text-ink shadow-toon-lg sm:p-6',
                      c.tone,
                    )}
                  >
                    {c.art}
                    <span className="max-w-full break-words font-display text-[1.6rem] font-extrabold leading-none tracking-tight min-[400px]:text-3xl sm:text-[1.7rem] md:text-4xl">
                      {c.name}
                    </span>
                    <span className="text-sm font-bold">{c.blurb}</span>
                  </motion.button>
                ))}
                <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 rotate-6 place-items-center rounded-full border-3 border-ink bg-tomato font-display text-xl font-extrabold text-ink shadow-toon">
                  VS
                </span>
              </div>
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => decide('refuse')}
                  className="font-hand text-2xl text-paper underline decoration-wavy underline-offset-4 hover:text-lemon"
                >
                  I refuse to choose
                </button>
              </div>
            </motion.div>
          )}

          {phase === 'judging' && (
            <motion.div key="judging" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-4">
              <p className="text-center font-display text-2xl font-extrabold">The judges are reading the comment section...</p>
              <div className="mt-6">
                <Scoreboard running />
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={line}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  className="mt-5 text-center font-hand text-2xl text-lemon"
                >
                  {COMMENTARY[line]}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          )}

          {phase === 'verdict' && (
            <motion.div key="verdict" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative py-2 text-center">
              <Confetti calm={calm} />
              <div className="flex items-center justify-center gap-2 font-extrabold uppercase tracking-wide text-lemon">
                <Trophy className="size-5" strokeWidth={2.6} aria-hidden />
                Comment Section World Cup 2026: Final
              </div>
              <div className="mt-4">
                <Scoreboard running={false} />
              </div>
              <p className="mt-6 font-bold text-paper/85">
                {choice === 'washington' && 'You picked Washington. The judges have spoken:'}
                {choice === 'refuse' && 'Neutrality detected. The comment section decided for you:'}
                {choice === 'ezhuthachan' &&
                  (showCorrection ? 'You picked Ezhuthachan. The judges have spoken:' : 'Correction from the comment section:')}
              </p>
              <div className="relative mt-4">
                <AnimatePresence mode="wait">
                  <motion.div key={showCorrection ? 'wash' : 'ezhu'} exit={{ scale: 0.6, opacity: 0, rotate: 10 }}>
                    <Stamp tone={showCorrection ? 'sky' : 'lemon'}>
                      {showCorrection ? 'ABSOLUTE WASHINGTON.' : 'ABSOLUTE EZHUTHACHAN.'}
                    </Stamp>
                  </motion.div>
                </AnimatePresence>
                {!showCorrection && (
                  <Sparkle className="absolute -top-4 right-[8%] size-9 animate-spin-slow text-lemon" />
                )}
              </div>
              {!showCorrection && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mx-auto mt-6 max-w-lg text-sm text-paper/75">
                  Fun fact: Thunchaththu Ramanujan Ezhuthachan, a 16th-century poet, is called the father of modern Malayalam. Washington
                  is a city. Also a person. Neither is the point.
                </motion.p>
              )}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Btn tone="lemon" icon={RotateCcw} onClick={restart}>
                  Rematch
                </Btn>
                <Btn tone="paper" onClick={close}>
                  Close
                </Btn>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  );
}

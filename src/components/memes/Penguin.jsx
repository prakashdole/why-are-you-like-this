// The nihilist penguin. Stands on an "assigned position", periodically walks off toward a distant mountain.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useChaos } from '../../lib/chaos.jsx';

const rand = (a, b) => a + Math.random() * (b - a);

function PenguinArt({ look }) {
  const px = look * 1.6;
  return (
    <svg viewBox="0 0 56 64" aria-hidden className="h-16 w-14 overflow-visible">
      <ellipse cx="19" cy="60" rx="7" ry="3.5" className="fill-tomato stroke-ink" strokeWidth="2.5" />
      <ellipse cx="37" cy="60" rx="7" ry="3.5" className="fill-tomato stroke-ink" strokeWidth="2.5" />
      <ellipse cx="28" cy="38" rx="18" ry="24" className="fill-ink" />
      <ellipse cx="28" cy="42" rx="11" ry="17" className="fill-paper stroke-ink" strokeWidth="2" />
      <ellipse cx="8.5" cy="40" rx="4.5" ry="12" transform="rotate(14 8.5 40)" className="fill-ink stroke-paper" strokeWidth="1.5" />
      <ellipse cx="47.5" cy="40" rx="4.5" ry="12" transform="rotate(-14 47.5 40)" className="fill-ink stroke-paper" strokeWidth="1.5" />
      <circle cx="28" cy="17" r="13" className="fill-ink" />
      {/* Adelie eye rings, half-lidded: he is done with this. */}
      <circle cx="21" cy="15" r="4.6" className="fill-paper" />
      <circle cx="35" cy="15" r="4.6" className="fill-paper" />
      <circle cx={21 + px} cy="16.5" r="2" className="fill-ink" />
      <circle cx={35 + px} cy="16.5" r="2" className="fill-ink" />
      <rect x="16.2" y="10" width="9.6" height="5" className="fill-ink" />
      <rect x="30.2" y="10" width="9.6" height="5" className="fill-ink" />
      <path d="M23 21h10l-5 7z" className="fill-lemon stroke-ink" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function Mountain() {
  return (
    <svg viewBox="0 0 80 48" aria-hidden className="h-12 w-20">
      <path d="M2 46L26 10l12 16 10-12 30 32z" className="fill-lilac stroke-ink" strokeWidth="3" strokeLinejoin="round" />
      <path d="M20 19l6-9 6 8-4-2-3 3z" className="fill-paper stroke-ink" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export default function Penguin() {
  const { notify, discover, play, flags, brainrot } = useChaos();
  const reduce = useReducedMotion();
  const tm = !!flags.taskManagerOpen;
  const [phase, setPhase] = useState('home'); // home | leaving | gone | returning

  const walkSecs = Math.min(9, Math.max(3.5, window.innerWidth / 150));
  const dur = reduce ? 0.4 : phase === 'leaving' && tm ? 2.4 : walkSecs;

  useEffect(() => {
    let t = 0;
    if (phase === 'home') {
      if (tm) t = setTimeout(() => setPhase('leaving'), 0);
      else if (!reduce) t = setTimeout(() => setPhase('leaving'), rand(25000, 45000));
    } else if (phase === 'leaving') {
      t = setTimeout(() => setPhase('gone'), dur * 1000);
    } else if (phase === 'gone') {
      if (!tm) t = setTimeout(() => setPhase('returning'), reduce ? 8000 : rand(6000, 10000));
    } else if (tm) {
      t = setTimeout(() => setPhase('leaving'), 0);
    } else {
      t = setTimeout(() => setPhase('home'), dur * 1000);
    }
    return () => clearTimeout(t);
  }, [phase, tm, reduce, dur]);

  const away = phase === 'leaving' || phase === 'gone';
  const walking = phase === 'leaving' || phase === 'returning';
  const scale = 0.5 + brainrot.aura / 100;
  const target = away && !reduce ? -(window.innerWidth + 160) / scale : 0;
  const look = reduce ? 0 : phase === 'leaving' ? -1 : phase === 'returning' ? 1 : 0;

  return (
    <>
      <AnimatePresence>
        {phase !== 'home' && !reduce && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="pointer-events-none fixed bottom-0 left-0 z-40"
          >
            <Mountain />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none fixed bottom-3 right-3 z-40">
        <div className="aura-scale relative flex w-16 origin-bottom flex-col items-center">
          {/* The sign stays at the post. The penguin does not. */}
          <div aria-hidden className="absolute -left-12 bottom-1 flex w-14 flex-col items-center">
            <span className="rounded border-2 border-ink bg-lemon px-0.5 py-px text-center font-hand text-[13px] leading-[0.95] text-ink">
              assigned position
            </span>
            <span className="h-4 w-1 border-x-2 border-ink bg-paper-2" />
          </div>

          <motion.div
            initial={false}
            animate={{ x: target, opacity: reduce && away ? 0 : 1 }}
            transition={{ duration: dur, ease: 'linear' }}
            className="relative"
          >
            <AnimatePresence>
              {tm && phase === 'leaving' && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-full right-0 mb-1 whitespace-nowrap rounded-xl border-3 border-ink bg-paper px-2 py-0.5 font-hand text-lg leading-tight text-ink"
                >
                  not my task
                </motion.span>
              )}
            </AnimatePresence>
            <button
              type="button"
              aria-label="Nihilist penguin"
              onClick={() => {
                play('organ');
                notify({ title: 'Bro has his own priorities.', tone: 'meme' });
                discover('penguin');
              }}
              className="pointer-events-auto block rounded-lg"
            >
              <motion.div
                style={{ originY: 1 }}
                animate={{ rotate: walking && !reduce ? [-7, 7] : 0 }}
                transition={
                  walking && !reduce
                    ? { duration: 0.24, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
                    : { duration: 0.2 }
                }
              >
                <PenguinArt look={look} />
              </motion.div>
            </button>
          </motion.div>

          <div aria-hidden className="-mt-1 h-3 w-16 rounded-md border-3 border-ink bg-sky" />
        </div>
      </div>
    </>
  );
}

import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'framer-motion';
import { FastForward, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import hussSound from '../assets/huss-huss-huss.mp3';
import { useChaos } from '../lib/chaos.jsx';
import { Btn, Sticker } from './ui.jsx';

const MESSAGES = [
  'Consulting the coffee machine...',
  'Asking the pixels for permission...',
  'Negotiating with the loading bar...',
  'Almost there. Emotionally.',
];

// [ms, percent]. The bar jumps, slides back, stalls at 67, falls again, then sprints. Always done at 5 s.
const SCRIPT = [
  [0, 0], [450, 18], [800, 37], [1150, 29], [1550, 52], [1900, 67],
  [2900, 67], [3200, 55], [3650, 86], [4150, 99], [4600, 99], [5000, 100],
];
const DONE_AT = 5000;

function progressAt(t) {
  for (let i = 1; i < SCRIPT.length; i++) {
    const [t0, p0] = SCRIPT[i - 1];
    const [t1, p1] = SCRIPT[i];
    if (t <= t1) return p0 + (p1 - p0) * ((t - t0) / (t1 - t0));
  }
  return 100;
}

function barMood(t) {
  if (t > 1150 && t < 1550) return 'oops, wrong way';
  if (t >= 1900 && t < 2900) return 'taking a 67 break';
  if (t >= 2900 && t < 3200) return 'it got scared';
  if (t >= 4150 && t < 4600) return 'one more second...';
  return null;
}

/** Original blocky "huss huss huss" baller: grinding alone while the whole town parties. */
function HussBaller({ calm }) {
  const loop = (duration, extra = {}) => (calm ? { duration: 0 } : { duration, repeat: Infinity, ease: 'easeInOut', ...extra });
  return (
    <div className="relative mx-auto h-52 w-60">
      <svg viewBox="0 0 200 170" aria-hidden className="absolute inset-0 size-full overflow-visible">
        <motion.ellipse
          cx="150"
          cy="160"
          rx="20"
          ry="5"
          className="fill-ink/15"
          animate={calm ? undefined : { scaleX: [0.6, 1.1, 0.6] }}
          transition={loop(0.55)}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
        <motion.g animate={calm ? undefined : { y: [0, -5, 0] }} transition={loop(0.55)}>
          <rect x="62" y="110" width="22" height="46" className="fill-mint stroke-ink" strokeWidth="4" />
          <rect x="86" y="110" width="22" height="46" className="fill-mint stroke-ink" strokeWidth="4" />
          <rect x="38" y="64" width="20" height="44" className="fill-lemon stroke-ink" strokeWidth="4" />
          <rect x="56" y="62" width="58" height="52" rx="3" className="fill-sky stroke-ink" strokeWidth="4" />
          <motion.rect
            x="114"
            y="64"
            width="20"
            height="44"
            className="fill-lemon stroke-ink"
            strokeWidth="4"
            animate={calm ? undefined : { rotate: [-8, 24, -8] }}
            transition={loop(0.55)}
            style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
          />
          <rect x="62" y="14" width="46" height="46" rx="8" className="fill-lemon stroke-ink" strokeWidth="4" />
          <circle cx="76" cy="34" r="3.6" className="fill-ink" />
          <circle cx="94" cy="34" r="3.6" className="fill-ink" />
          <path d="M74 46c5 5 16 5 21 0" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <motion.path
            d="M112 22c3 5 3 9 0 11-3-2-3-6 0-11z"
            className="fill-sky stroke-ink"
            strokeWidth="2"
            animate={calm ? undefined : { y: [0, 16], opacity: [1, 0] }}
            transition={loop(0.9, { ease: 'easeIn' })}
          />
        </motion.g>
        <motion.g
          animate={calm ? undefined : { y: [0, 40, 0] }}
          transition={loop(0.55, { times: [0, 0.5, 1], ease: ['easeIn', 'easeOut'] })}
        >
          <circle cx="150" cy="114" r="15" className="fill-tomato stroke-ink" strokeWidth="3.5" />
          <path
            d="M135 114h30M150 99v30M140 103c6 6 6 16 0 22M160 103c-6 6-6 16 0 22"
            className="stroke-ink"
            strokeWidth="2.4"
            fill="none"
          />
        </motion.g>
      </svg>
      {['huss', 'huss', 'huss'].map((word, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute rounded-full border-3 border-ink bg-paper px-2.5 py-0.5 font-hand text-xl leading-tight text-ink shadow-toon-sm"
          style={{ left: `${2 + i * 20}%`, top: `${i % 2 ? 2 : 14}%` }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={calm ? { opacity: 1, scale: 1 } : { opacity: [0, 1, 1, 0], scale: [0.4, 1.1, 1, 0.8], y: [6, 0, -6, -14] }}
          transition={calm ? { duration: 0 } : { duration: 1.2, repeat: Infinity, delay: i * 0.38, repeatDelay: 0.25 }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}

function IntroCard() {
  const words = ['your', 'time,', 'wasted.'];
  return (
    <motion.div
      key="intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-10 grid place-items-center bg-ink px-6 text-center text-paper"
    >
      <div>
        <motion.p
          initial={{ scale: 3, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: -2 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14 }}
          className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-lemon sm:text-7xl"
        >
          Why are you like this?
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-4 font-hand text-3xl"
        >
          proudly presents
        </motion.p>
        <p className="mt-3 flex flex-wrap justify-center gap-x-3 font-display text-3xl font-extrabold sm:text-5xl">
          {words.map((w, i) => (
            <motion.span
              key={w}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 + i * 0.25, type: 'spring', stiffness: 400, damping: 18 }}
            >
              {w}
            </motion.span>
          ))}
        </p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-6 text-sm text-paper/70"
        >
          (You skipped the intro. This is the intro.)
        </motion.p>
      </div>
    </motion.div>
  );
}

export default function LoadingScreen() {
  const { finishBoot } = useChaos();
  const calm = useReducedMotion();
  const isPresent = useIsPresent();
  const [t, setT] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading -> skipping -> intro
  const [soundPlaying, setSoundPlaying] = useState(false);
  const introAudio = useRef(null);
  const retryOnClick = useRef(false);
  const timers = useRef([]);
  const soundActive = isPresent && phase === 'loading';

  // Scripted progress. Reduced motion squeezes the same script into ~2 s.
  useEffect(() => {
    if (phase !== 'loading') return undefined;
    const speed = calm ? DONE_AT / 2000 : 1;
    const start = performance.now();
    let raf = 0;
    let done = false;
    const tick = (now) => {
      const elapsed = Math.min(DONE_AT, (now - start) * speed);
      setT(elapsed);
      if (elapsed >= DONE_AT) {
        if (!done) {
          done = true;
          timers.current.push(setTimeout(finishBoot, 350));
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, calm, finishBoot]);

  useEffect(() => {
    if (!soundActive) return undefined;
    const audio = introAudio.current;
    let active = true;
    audio.play().catch((error) => {
      if (active && error.name === 'NotAllowedError') retryOnClick.current = true;
    });
    return () => {
      active = false;
      retryOnClick.current = false;
      audio.pause();
    };
  }, [soundActive]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const toggleSound = () => {
    retryOnClick.current = false;
    const audio = introAudio.current;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const skip = () => {
    setPhase('skipping');
    timers.current.push(
      setTimeout(() => setPhase('intro'), 450),
      setTimeout(finishBoot, 450 + 2000),
    );
  };

  const pct = Math.round(progressAt(t));
  const message = MESSAGES[Math.min(MESSAGES.length - 1, Math.floor(t / 1250))];
  const mood = barMood(t);
  const stalled67 = t >= 1900 && t < 2900;

  return (
    <motion.div
      aria-label="Loading"
      onClick={(event) => {
        if (soundActive && retryOnClick.current && !event.target.closest('button')) toggleSound();
      }}
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: calm ? 0.15 : 0.7, ease: [0.7, 0, 0.3, 1] } }}
      className="fixed inset-0 z-[100] overflow-hidden border-b-3 border-ink bg-paper text-ink"
    >
      <audio
        ref={introAudio}
        src={hussSound}
        preload="auto"
        onPlay={() => setSoundPlaying(true)}
        onPause={() => setSoundPlaying(false)}
      />
      <div className="mx-auto flex h-full max-w-xl flex-col items-center justify-center px-5 text-center">
        <p className="font-display text-sm font-extrabold uppercase tracking-tight">Why are you like this?</p>

        <HussBaller calm={calm} />

        <h1 className="mt-1 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          HUSS HUSS HUSS... your patience is running out.
        </h1>
        <p className="mt-1 font-hand text-2xl leading-tight text-ink-soft">
          In this town, every website loads instantly. Except me.
        </p>

        <div className="relative mt-7 w-full">
          <div className="h-9 w-full overflow-hidden rounded-full border-3 border-ink bg-paper shadow-toon">
            <div
              className="h-full border-r-3 border-ink bg-lemon transition-[width] duration-100"
              style={{
                width: `${Math.max(pct, 4)}%`,
                backgroundImage:
                  'repeating-linear-gradient(-45deg, transparent 0 12px, color-mix(in oklch, var(--color-ink) 12%, transparent) 12px 24px)',
              }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between gap-3" role="status" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={message}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                className="text-left font-bold"
              >
                {phase === 'loading' ? message : 'Skipping intro...'}
              </motion.p>
            </AnimatePresence>
            <motion.span
              animate={stalled67 && !calm ? { rotate: [-6, 6, -6] } : { rotate: 0 }}
              transition={stalled67 ? { duration: 0.4, repeat: Infinity } : { duration: 0.2 }}
              className="font-display text-3xl font-extrabold tabular-nums"
            >
              {pct}%
            </motion.span>
          </div>
          <AnimatePresence>
            {mood && phase === 'loading' && (
              <motion.span
                key={mood}
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: -6 }}
                exit={{ scale: 0 }}
                className="absolute -top-9 right-2"
              >
                <Sticker tone={stalled67 ? 'bubble' : 'lemon'} rotate={-6}>
                  {mood}
                </Sticker>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-6 max-w-sm text-balance text-sm text-ink-soft">We value your patience. Unfortunately, we cannot return it.</p>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Btn tone="paper" size="sm" icon={FastForward} onClick={skip} disabled={phase !== 'loading'} sound={null}>
            Skip intro
          </Btn>
          <Btn
            tone="paper"
            size="sm"
            icon={soundPlaying ? Volume2 : VolumeX}
            onClick={toggleSound}
            disabled={!soundActive}
            sound={null}
          >
            {soundPlaying ? 'Pause sound' : 'Play sound'}
          </Btn>
        </div>
      </div>

      <AnimatePresence>{phase === 'intro' && <IntroCard />}</AnimatePresence>
    </motion.div>
  );
}

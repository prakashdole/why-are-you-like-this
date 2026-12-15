// "Ravi Kishan energy": an over-the-top hype card for a tiny decision. Original cartoon face, not a likeness.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { useChaos } from '../../lib/chaos.jsx';
import { cx, pick } from '../../lib/cx.js';

const CATCHPHRASES = ['Money follows, maaa brothaaa.', 'Jaldi the late.', 'Home from work.', 'Headquarters ko inform karo.'];
const STAMPS = ['HISTORIC MOMENT', 'BREAKING'];

// Speed lines radiating from the face (computed once).
const RAYS = Array.from({ length: 36 }, (_, i) => {
  const a = (i / 36) * Math.PI * 2;
  return { x1: 70 + Math.cos(a) * 36, y1: 100 + Math.sin(a) * 36, x2: 70 + Math.cos(a) * 520, y2: 100 + Math.sin(a) * 520 };
});

function Rays() {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 size-full text-ink">
      {RAYS.map((r, i) => (
        <line key={i} {...r} stroke="currentColor" strokeWidth={i % 2 ? 2 : 5} opacity="0.13" />
      ))}
    </svg>
  );
}

function HypeFace({ calm }) {
  const wiggle = (values) => (calm ? undefined : { y: values });
  const loop = { duration: 0.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' };
  return (
    <motion.svg
      viewBox="0 0 120 120"
      aria-hidden
      className="size-20 shrink-0 overflow-visible sm:size-28"
      animate={calm ? undefined : { rotate: [-4, 4] }}
      transition={{ duration: 0.35, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
    >
      <circle cx="60" cy="62" r="46" className="fill-lemon stroke-ink" strokeWidth="4" />
      <ellipse cx="30" cy="80" rx="8" ry="5" className="fill-bubble" />
      <ellipse cx="90" cy="80" rx="8" ry="5" className="fill-bubble" />
      {/* huge eyes */}
      <circle cx="44" cy="56" r="16" className="fill-paper stroke-ink" strokeWidth="4" />
      <circle cx="76" cy="56" r="16" className="fill-paper stroke-ink" strokeWidth="4" />
      <motion.g animate={calm ? undefined : { x: [-2.5, 2.5] }} transition={{ ...loop, duration: 0.18 }}>
        <circle cx="44" cy="56" r="6.5" className="fill-ink" />
        <circle cx="76" cy="56" r="6.5" className="fill-ink" />
        <circle cx="46" cy="53" r="2" className="fill-paper" />
        <circle cx="78" cy="53" r="2" className="fill-paper" />
      </motion.g>
      {/* dramatic eyebrows */}
      <motion.path d="M24 36Q40 16 60 30" fill="none" className="stroke-ink" strokeWidth="6" strokeLinecap="round" animate={wiggle([0, -6])} transition={loop} />
      <motion.path d="M60 30Q80 16 96 36" fill="none" className="stroke-ink" strokeWidth="6" strokeLinecap="round" animate={wiggle([-6, 0])} transition={loop} />
      <path d="M56 70q4 5 8 0" fill="none" className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
      {/* gasping mouth */}
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={calm ? undefined : { scaleY: [1, 1.25] }}
        transition={{ ...loop, duration: 0.3 }}
      >
        <ellipse cx="60" cy="94" rx="13" ry="11" className="fill-ink" />
        <ellipse cx="60" cy="99" rx="7" ry="4" className="fill-tomato" />
      </motion.g>
      <path d="M100 18q9 13 0 18q-9-5 0-18z" className="fill-sky stroke-ink" strokeWidth="2.5" strokeLinejoin="round" />
    </motion.svg>
  );
}

function ReactionCard({ reaction, onDismiss }) {
  const calm = useReducedMotion();
  const [stamp] = useState(() => pick(STAMPS));
  const [fallback] = useState(() => pick(CATCHPHRASES));
  const long = reaction.text.length > 22;
  return (
    <motion.button
      type="button"
      onClick={onDismiss}
      aria-label={`${reaction.text} Click to dismiss.`}
      initial={calm ? { opacity: 0 } : { scale: 1.8, rotate: -7, opacity: 0 }}
      animate={calm ? { opacity: 1 } : { scale: 1, rotate: 0, opacity: 1 }}
      exit={{ scale: 0.7, opacity: 0, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', stiffness: 520, damping: 17 }}
      className="pointer-events-auto relative w-[min(92vw,34rem)] text-left"
    >
      <span className={cx('relative block overflow-hidden rounded-blob border-3 border-ink bg-tomato text-ink shadow-toon-lg', !calm && 'animate-shake [animation-delay:0.18s]')}>
        <Rays />
        <span className="relative flex items-center gap-3 p-4 pt-7 sm:gap-5 sm:p-6 sm:pt-8">
          <HypeFace calm={calm} />
          <span className="block min-w-0 flex-1">
            <span className="inline-block rounded-full bg-ink px-2.5 py-1 font-display text-[11px] font-extrabold uppercase leading-none tracking-widest text-paper">
              Ravi Kishan energy
            </span>
            <span
              className={cx(
                'mt-2 block font-display font-extrabold uppercase leading-[0.95] tracking-tight',
                long ? 'text-2xl sm:text-4xl' : 'text-3xl sm:text-5xl',
              )}
            >
              {reaction.text}
            </span>
            <span className="mt-2 block font-hand text-xl leading-tight sm:text-2xl">{reaction.sub ?? fallback}</span>
          </span>
        </span>
      </span>
      <span
        aria-hidden
        className="absolute -left-2 -top-3 -rotate-6 rounded-md border-3 border-ink bg-paper px-2.5 py-1 font-display text-xs font-extrabold uppercase leading-none tracking-widest text-ink shadow-toon-sm"
      >
        {stamp}
      </span>
    </motion.button>
  );
}

export default function ReactionLayer() {
  const { reaction, dismissReaction } = useChaos();
  return (
    <div className="pointer-events-none fixed inset-x-0 top-1/2 z-[80] flex -translate-y-1/2 justify-center px-3 md:top-20 md:translate-y-0">
      <AnimatePresence>
        {reaction && <ReactionCard key={reaction.id} reaction={reaction} onDismiss={dismissReaction} />}
      </AnimatePresence>
    </div>
  );
}

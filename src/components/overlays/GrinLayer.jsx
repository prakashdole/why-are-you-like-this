// "Varun Dhawan grin": an original cartoon face peeks in from the left with a lopsided "tedhi" smirk.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useChaos } from '../../lib/chaos.jsx';
import { Sparkle } from '../ui.jsx';

function GrinFace({ calm }) {
  return (
    <span className="relative block size-24 shrink-0 sm:size-28">
      <svg viewBox="0 0 120 120" aria-hidden className="size-full overflow-visible">
        <circle cx="60" cy="66" r="44" className="fill-mint stroke-ink" strokeWidth="4" />
        <path d="M16 54Q12 12 60 10Q108 12 104 54Q92 32 60 34Q34 32 16 54z" className="fill-ink" />
        {/* smug half-lidded eyes looking sideways */}
        <ellipse cx="42" cy="62" rx="10" ry="8" className="fill-paper stroke-ink" strokeWidth="3" />
        <ellipse cx="78" cy="62" rx="10" ry="8" className="fill-paper stroke-ink" strokeWidth="3" />
        <circle cx="46" cy="64" r="4" className="fill-ink" />
        <circle cx="82" cy="64" r="4" className="fill-ink" />
        <path d="M32 62a10 8 0 0 1 20 0z" className="fill-mint stroke-ink" strokeWidth="3" strokeLinejoin="round" />
        <path d="M68 62a10 8 0 0 1 20 0z" className="fill-mint stroke-ink" strokeWidth="3" strokeLinejoin="round" />
        {/* one flat brow, one raised brow */}
        <path d="M30 49h24" fill="none" className="stroke-ink" strokeWidth="5" strokeLinecap="round" />
        <motion.path
          d="M68 42Q80 32 94 44"
          fill="none"
          className="stroke-ink"
          strokeWidth="5"
          strokeLinecap="round"
          animate={calm ? undefined : { y: [0, -5, 0, -5, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 0.8 }}
        />
        {/* the tedhi smile: one corner only */}
        <path d="M38 88Q58 96 80 82Q86 78 90 72" fill="none" className="stroke-ink" strokeWidth="5" strokeLinecap="round" />
        <path d="M91 68q6 5 3 12" fill="none" className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
        <rect x="63" y="87" width="9" height="6" rx="1.5" className="fill-paper stroke-ink" strokeWidth="2" />
      </svg>
      <motion.span
        aria-hidden
        className="absolute left-[56%] top-[70%] size-6 text-lemon"
        animate={calm ? undefined : { scale: [0, 1.2, 0], rotate: [0, 40, 80] }}
        transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.7 }}
      >
        <Sparkle className="size-full" />
      </motion.span>
    </span>
  );
}

export default function GrinLayer() {
  const { grinState, dismissGrin } = useChaos();
  const calm = useReducedMotion();
  return (
    <AnimatePresence>
      {grinState && (
        <motion.button
          key={grinState.id}
          type="button"
          onClick={dismissGrin}
          aria-label={`${grinState.text} Click to dismiss.`}
          initial={{ x: -180, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -180, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="fixed left-0 top-1/2 z-[80] flex -translate-y-1/2 items-center text-left"
        >
          <span className="-ml-8 block">
            <GrinFace calm={calm} />
          </span>
          <span className="relative ml-1 block max-w-[min(58vw,15rem)] rounded-blob-sm border-3 border-ink bg-paper px-3 py-2 text-ink shadow-toon">
            <span aria-hidden className="absolute -left-2 top-1/2 size-3 -translate-y-1/2 rotate-45 border-b-3 border-l-3 border-ink bg-paper" />
            <span className="block font-display font-extrabold leading-tight">{grinState.text}</span>
            <span className="mt-1 block font-hand text-base leading-none text-ink-soft">Certified tedhi smile</span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { Bell, Check, PartyPopper, Sparkles, TriangleAlert, X } from 'lucide-react';
import { useChaos } from '../../lib/chaos.jsx';
import { cx } from '../../lib/cx.js';

const TONE = {
  info: { bg: 'bg-sky', icon: Bell },
  success: { bg: 'bg-mint', icon: Check },
  warn: { bg: 'bg-tomato', icon: TriangleAlert },
  meme: { bg: 'bg-lemon', icon: Sparkles },
  egg: { bg: 'bg-lilac', icon: PartyPopper },
};

export default function ToastStack() {
  const { toasts, dismissToast } = useChaos();
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-3 top-20 z-[90] flex flex-col items-end gap-3 sm:inset-x-auto sm:right-5 sm:w-[22rem]"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t, i) => {
          const tone = TONE[t.tone] ?? TONE.info;
          const Icon = t.icon ?? tone.icon;
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 90, rotate: 8, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, x: 70, scale: 0.8, transition: { duration: 0.18 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className={cx(
                'pointer-events-auto flex w-full items-start gap-3 rounded-blob-sm border-3 border-ink p-3 text-ink shadow-toon',
                // Phones: only the newest two, so the page stays readable.
                i < toasts.length - 2 && 'max-sm:hidden',
                tone.bg,
              )}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full border-3 border-ink bg-paper">
                <Icon className="size-4" strokeWidth={2.75} aria-hidden />
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="font-display font-extrabold leading-tight">{t.title}</p>
                {t.body && <p className="mt-1 text-sm leading-snug">{t.body}</p>}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                aria-label="Dismiss notification"
                className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper transition-transform hover:rotate-90"
              >
                <X className="size-3.5" strokeWidth={3} aria-hidden />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

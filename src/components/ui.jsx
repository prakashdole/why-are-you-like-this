// Shared cartoon primitives. Use these instead of re-styling buttons, cards and modals per section.
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useChaos } from '../lib/chaos.jsx';
import { cx } from '../lib/cx.js';

export const BG = {
  paper: 'bg-paper text-ink',
  paper2: 'bg-paper-2 text-ink',
  ink: 'bg-ink text-paper',
  night: 'bg-night text-paper',
  lemon: 'bg-lemon text-ink',
  tomato: 'bg-tomato text-ink',
  mint: 'bg-mint text-ink',
  lilac: 'bg-lilac text-ink',
  sky: 'bg-sky text-ink',
  bubble: 'bg-bubble text-ink',
  grape: 'bg-grape text-paper',
};

const SHADOW = { none: '', sm: 'shadow-toon-sm', md: 'shadow-toon', lg: 'shadow-toon-lg' };
const DARK_TONES = new Set(['ink', 'night', 'grape']);

const BTN_SIZE = {
  sm: 'px-3.5 py-2 text-sm gap-1.5',
  md: 'px-5 py-3 text-base gap-2',
  lg: 'px-7 py-4 text-lg gap-2.5',
  xl: 'px-10 py-5 text-2xl gap-3',
};

/** Cartoon button. String children go through the "Language" setting. */
export function Btn({
  tone = 'lemon',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  sound = 'boop',
  translate = true,
  className,
  children,
  onClick,
  type = 'button',
  ...rest
}) {
  const { L, play } = useChaos();
  return (
    <button
      type={type}
      onClick={(e) => {
        if (sound) play(sound);
        onClick?.(e);
      }}
      className={cx(
        'inline-flex select-none items-center justify-center whitespace-nowrap rounded-blob border-3 border-ink font-display font-extrabold leading-none shadow-toon',
        'transition-[translate,box-shadow,background-color] duration-150 ease-spring',
        'hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-toon-md active:translate-x-1 active:translate-y-1 active:shadow-none',
        'disabled:pointer-events-none disabled:opacity-50',
        BG[tone],
        BTN_SIZE[size],
        className,
      )}
      {...rest}
    >
      {Icon && <Icon aria-hidden className="size-[1.1em] shrink-0" strokeWidth={2.6} />}
      {children != null && <span>{translate ? L(children) : children}</span>}
      {IconRight && <IconRight aria-hidden className="size-[1.1em] shrink-0" strokeWidth={2.6} />}
    </button>
  );
}

export function Card({ as: Tag = 'div', tone = 'paper', shadow = 'md', className, children, ...rest }) {
  return (
    <Tag className={cx('rounded-blob border-3 border-ink', BG[tone], SHADOW[shadow], className)} {...rest}>
      {children}
    </Tag>
  );
}

/** Section wrapper: consistent spacing, scroll offset under the sticky nav, tilted title (brainrot "confusion"). */
export function Section({ id, title, kicker, note, tone, className, children }) {
  return (
    <section id={id} className={cx('relative scroll-mt-20 px-4 py-20 sm:px-6 md:py-28', tone && BG[tone], className)}>
      <div className="mx-auto max-w-6xl">
        {(title || kicker || note) && (
          <header className="mb-10 max-w-3xl md:mb-14">
            {kicker && <p className="mb-2 font-hand text-2xl leading-none text-grape">{kicker}</p>}
            {title && (
              <h2 className="chaos-tilt origin-left font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
                {title}
              </h2>
            )}
            {note && <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{note}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/** Accessible modal. Always closable: X button, Escape, or backdrop click. Never trap anyone. */
export function Modal({ open, onClose, title, tone = 'paper', size = 'md', footer, className, children }) {
  const titleId = useId();
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && closeRef.current?.();
    window.addEventListener('keydown', onKey);
    const raf = requestAnimationFrame(() => panelRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const width = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' }[size];
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink/55" onClick={() => closeRef.current?.()} aria-hidden />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            tabIndex={-1}
            initial={{ scale: 0.6, rotate: -5, y: 40 }}
            animate={{ scale: 1, rotate: 0, y: 0 }}
            exit={{ scale: 0.75, rotate: 4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            className={cx(
              'relative max-h-[88dvh] w-full overflow-y-auto rounded-blob border-3 border-ink p-6 shadow-toon-lg outline-none sm:p-8',
              BG[tone],
              width,
              className,
            )}
          >
            <button
              type="button"
              onClick={() => closeRef.current?.()}
              aria-label="Close"
              className="absolute right-3 top-3 grid size-10 place-items-center rounded-full border-3 border-ink bg-paper text-ink shadow-toon-sm transition-transform hover:rotate-90"
            >
              <X className="size-5" strokeWidth={3} aria-hidden />
            </button>
            {title && (
              <h2 id={titleId} className="pr-12 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                {title}
              </h2>
            )}
            <div className={cx(title && 'mt-4')}>{children}</div>
            {footer && <div className="mt-6 flex flex-wrap gap-3">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

const TIP_ALIGN = {
  center: { bubble: 'left-1/2 -translate-x-1/2', tail: 'left-1/2 -translate-x-1/2' },
  start: { bubble: 'left-0', tail: 'left-4' },
  end: { bubble: 'right-0', tail: 'right-4' },
};

/** Custom speech-bubble tooltip. Hover (short delay) or keyboard focus (instant). `align="end"` near the right edge. */
export function Tooltip({ content, side = 'top', align = 'center', delay = 250, className, children }) {
  const pos = TIP_ALIGN[align] ?? TIP_ALIGN.center;
  const [open, setOpen] = useState(false);
  const timer = useRef(0);
  const id = useId();
  useEffect(() => () => clearTimeout(timer.current), []);
  const show = (ms) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), ms);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  return (
    <span
      className={cx('relative inline-flex', className)}
      onPointerEnter={() => show(delay)}
      onPointerLeave={hide}
      onFocus={() => show(0)}
      onBlur={hide}
      aria-describedby={open ? id : undefined}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.span
            id={id}
            role="tooltip"
            initial={{ opacity: 0, y: side === 'top' ? 8 : -8, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 500, damping: 26 }}
            className={cx(
              'pointer-events-none absolute z-[95] w-max max-w-[15rem] rounded-xl border-3 border-ink bg-ink px-3 py-2 text-center text-sm font-bold normal-case leading-snug tracking-normal text-paper',
              pos.bubble,
              side === 'top' ? 'bottom-full mb-3' : 'top-full mt-3',
            )}
          >
            {content}
            <span
              aria-hidden
              className={cx('absolute size-3 rotate-45 bg-ink', pos.tail, side === 'top' ? '-bottom-2' : '-top-2')}
            />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

/** Chunky range slider. `display` overrides the value readout (e.g. "infinite"). */
export function Slider({ label, value, onChange, onCommit, min = 0, max = 100, step = 1, display, fill, hint, className }) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className={cx('block', className)}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 font-bold">
        <span>{label}</span>
        <span className="font-hand text-2xl leading-none">{display ?? value}</span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        onPointerUp={onCommit}
        onKeyUp={onCommit}
        className="toon-range mt-3"
        style={{ '--range-pct': `${pct}%`, ...(fill ? { '--range-fill': fill } : {}) }}
      />
      {hint && <p className="mt-2 text-sm text-ink-soft">{hint}</p>}
    </div>
  );
}

export function Toggle({ checked, onChange, label, className }) {
  const { play } = useChaos();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => {
        play('pop');
        onChange(!checked);
      }}
      className={cx('inline-flex items-center gap-3 text-left font-bold', className)}
    >
      <span
        className={cx(
          'relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border-3 border-ink px-0.5 shadow-toon-sm transition-colors',
          checked ? 'justify-end bg-mint' : 'justify-start bg-paper',
        )}
      >
        <motion.span layout transition={{ type: 'spring', stiffness: 600, damping: 30 }} className="size-5 rounded-full border-3 border-ink bg-ink" />
      </span>
      {label && <span>{label}</span>}
    </button>
  );
}

/** Handwritten sticky note. */
export function Sticker({ tone = 'lemon', rotate = -4, className, children }) {
  return (
    <span
      className={cx('inline-block rounded-md border-3 border-ink px-3 py-1 font-hand text-xl leading-tight shadow-toon-sm', BG[tone], className)}
      style={{ rotate: `${rotate}deg` }}
    >
      {children}
    </span>
  );
}

/** "67", sprinkled anywhere. Click it. Don't ask why. */
export function Six7({ className }) {
  const { notify, play } = useChaos();
  return (
    <Tooltip content="Don't ask.">
      <button
        type="button"
        aria-label="67"
        onClick={() => {
          play('pop');
          notify({ title: '67.', body: "That's it. That's the notification.", tone: 'meme' });
        }}
        className={cx(
          'inline-flex -rotate-6 items-center rounded-lg border-2 border-ink bg-lemon px-1.5 align-middle font-display text-[0.9em] font-extrabold leading-tight text-ink hover:animate-wiggle',
          className,
        )}
      >
        67
      </button>
    </Tooltip>
  );
}

/** Full-screen "page" (About, Contact, Forbidden Tab). Back button, Escape and browser Back all exit. */
export function PageShell({ title, kicker, tone = 'paper', className, children }) {
  const { navigate } = useChaos();
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && navigate('home');
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === 'string' ? title : 'Page'}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 240, damping: 30 }}
      className={cx('fixed inset-0 z-[60] overflow-y-auto overscroll-contain', BG[tone], className)}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b-3 border-ink bg-paper px-4 py-3 text-ink sm:px-6">
        <Btn tone="paper" size="sm" icon={ArrowLeft} onClick={() => navigate('home')}>
          Back to the chaos
        </Btn>
        <span className="hidden font-hand text-xl sm:inline">you are here. unfortunately.</span>
      </div>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-20">
        {kicker && (
          <p className={cx('mb-2 font-hand text-2xl leading-none', DARK_TONES.has(tone) ? 'text-lemon' : 'text-grape')}>{kicker}</p>
        )}
        <h1 className="chaos-tilt origin-left font-display text-5xl font-extrabold leading-[0.92] tracking-tight sm:text-7xl">{title}</h1>
        <div className="mt-10">{children}</div>
      </div>
    </motion.div>
  );
}

/* ---------- Doodles (decorative SVG, aria-hidden) ---------- */

export function Squiggle({ className, strokeWidth = 4 }) {
  return (
    <svg viewBox="0 0 120 16" fill="none" aria-hidden className={className}>
      <path
        d="M2 10c8-8 14 4 22-2s14 6 22 0 14-6 22 0 14 6 22 0 14-6 22 0"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M12 1.5c.8 5.6 3.3 8.6 10.5 10.5-7.2 1.9-9.7 4.9-10.5 10.5C11.2 16.9 8.7 13.9 1.5 12 8.7 10.1 11.2 7.1 12 1.5z"
        fill="currentColor"
        stroke="var(--color-ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn curved arrow pointing right-down. Rotate/flip with classes. */
export function Arrow({ className }) {
  return (
    <svg viewBox="0 0 80 60" fill="none" aria-hidden className={className}>
      <path d="M4 8c22-6 52 2 60 34" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M52 36l12 8 4-14" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

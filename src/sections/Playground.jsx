// "Try our award-losing features": the interactive demo tiles. Every button works. That is the worst part.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Crown, Download, ListChecks, Sparkles, Trash2, Users } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Btn, Card, Modal, Section } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';
import { EGGS, SECTIONS } from '../lib/config.js';
import { cx } from '../lib/cx.js';

const rand = (a, b) => a + Math.random() * (b - a);
const NUM_COLORS = ['text-lemon', 'text-tomato', 'text-mint', 'text-sky', 'text-bubble', 'text-lilac'];
const NUM_SIZES = ['text-4xl', 'text-5xl', 'text-6xl'];
const OUTLINE = '[-webkit-text-stroke:3px_var(--color-ink)] [paint-order:stroke_fill] [text-shadow:3px_3px_0_var(--color-ink)]';

function Tile({ tone = 'paper', icon: Icon, kicker, title, className, children }) {
  return (
    <Card tone={tone} className={cx('flex min-w-0 flex-col p-5 sm:p-6', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {kicker && <p className="font-hand text-xl leading-none text-ink-soft">{kicker}</p>}
          <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight tracking-tight">{title}</h3>
        </div>
        {Icon && (
          <span className="grid size-11 shrink-0 place-items-center rounded-full border-3 border-ink bg-paper text-ink shadow-toon-sm">
            <Icon className="size-5" strokeWidth={2.6} aria-hidden />
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-1 flex-col items-start gap-4">{children}</div>
    </Card>
  );
}

/* ---------- a. Why 67? ---------- */

function Hand({ x, label, delay, bob }) {
  const fingers = [-24, -12, 0, 12];
  return (
    <g transform={`translate(${x} 0)`}>
      <motion.g
        animate={bob ? { y: [0, -16, 0] } : undefined}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        <text x="0" y="14" textAnchor="middle" className="fill-paper font-display font-extrabold" fontSize="26">
          {label}
        </text>
        <g className="fill-lemon stroke-ink" strokeWidth="3" strokeLinejoin="round">
          <rect x="-8" y="76" width="16" height="48" rx="6" />
          <rect x="-38" y="52" width="22" height="11" rx="5.5" transform="rotate(-25 -27 57)" />
          <rect x="-24" y="42" width="48" height="40" rx="14" />
          {fingers.map((fx, i) => (
            <rect key={fx} x={fx} y={i === 0 || i === 3 ? 28 : 22} width="12" height={i === 0 || i === 3 ? 30 : 36} rx="6" />
          ))}
        </g>
      </motion.g>
    </g>
  );
}

function WeighingHands({ bob }) {
  return (
    <svg viewBox="0 0 260 130" aria-hidden className="mx-auto mt-4 h-32 w-full max-w-xs overflow-visible">
      <Hand x={70} label="6" delay={0} bob={bob} />
      <Hand x={190} label="7" delay={0.45} bob={bob} />
    </svg>
  );
}

function Burst({ reduce, onDone }) {
  const [bits] = useState(() => {
    const m = Math.min(window.innerWidth, window.innerHeight);
    return Array.from({ length: reduce ? 8 : 30 }, (_, i) => {
      const a = rand(0, Math.PI * 2);
      const d = m * rand(0.2, reduce ? 0.3 : 0.6);
      return {
        i,
        x: Math.cos(a) * d * 1.3,
        y: Math.sin(a) * d,
        rot: rand(-60, 60),
        delay: rand(0, 0.35),
        color: NUM_COLORS[i % NUM_COLORS.length],
        size: NUM_SIZES[i % NUM_SIZES.length],
        text: i % 4 === 3 ? '6 7' : '67',
      };
    });
  });
  useEffect(() => {
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [onDone]);
  return createPortal(
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[75] overflow-hidden">
      {bits.map((b) => (
        <motion.span
          key={b.i}
          className={cx('absolute left-1/2 top-1/2 font-display font-extrabold leading-none', b.size, b.color, OUTLINE)}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{ x: b.x, y: b.y, scale: [0, 1.5, 1], rotate: b.rot, opacity: [1, 1, 1, 0] }}
          transition={{ duration: reduce ? 1 : 2.4, delay: b.delay, ease: 'easeOut' }}
        >
          {b.text}
        </motion.span>
      ))}
    </div>,
    document.body,
  );
}

function Why67() {
  const { discover, play } = useChaos();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [burst, setBurst] = useState(0);
  const hit = useRef(false);
  const hold = useRef(0);

  const ask = useCallback(() => setCount((n) => n + 1), []);
  const stopHold = useCallback(() => {
    clearInterval(hold.current);
    hold.current = 0;
  }, []);
  const startHold = useCallback(() => {
    if (hold.current) return;
    ask();
    hold.current = setInterval(ask, 50);
  }, [ask]);
  const onHoldPointerDown = () => {
    startHold();
    window.addEventListener('pointerup', stopHold, { once: true });
    window.addEventListener('pointercancel', stopHold, { once: true });
  };

  useEffect(() => stopHold, [stopHold]);
  useEffect(() => {
    if (!open) stopHold();
  }, [open, stopHold]);
  useEffect(() => {
    if (count >= 67 && !hit.current) {
      hit.current = true;
      stopHold(); // Land exactly on 67 so the explanation stays on screen.
      setBurst((b) => b + 1);
      discover('why67');
      play('tada');
    }
  }, [count, discover, play, stopHold]);

  const done = count >= 67;
  const line =
    count === 0
      ? 'Ask. We dare you.'
      : count < 67
        ? `${67 - count} more until we tell you.`
        : count === 67
          ? "67. That's the entire explanation."
          : `${count}. It's over. The explanation was 67.`;
  const clearBurst = useCallback(() => setBurst(0), []);

  return (
    <>
      <Tile tone="lemon" icon={Sparkles} kicker="the question" title="Why 67?">
        <p className="leading-snug">A question nobody asked. Asked {count} {count === 1 ? 'time' : 'times'} so far.</p>
        {done && <p className="font-hand text-2xl leading-none">{line}</p>}
        <Btn
          tone="tomato"
          onClick={() => {
            ask();
            setOpen(true);
          }}
        >
          Why 67?
        </Btn>
      </Tile>

      <Modal open={open} onClose={() => setOpen(false)} title="You are not ready for the truth." tone="night" size="md">
        <div className="text-center">
          <p className="font-display text-8xl font-extrabold leading-none tabular-nums text-lemon">{count}</p>
          <p className="mt-3 font-hand text-2xl leading-tight">{line}</p>
          {done && <WeighingHands bob={!reduce} />}
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Btn tone="lemon" onClick={ask}>
              Why 67?
            </Btn>
            <Btn
              tone="tomato"
              sound={null}
              onPointerDown={onHoldPointerDown}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                  e.preventDefault();
                  startHold();
                }
              }}
              onKeyUp={stopHold}
              onBlur={stopHold}
              onContextMenu={(e) => e.preventDefault()}
              style={{ touchAction: 'manipulation' }}
            >
              Hold to ask faster
            </Btn>
          </div>
          {count > 0 && (
            <button
              type="button"
              onClick={() => {
                setCount(0);
                hit.current = false;
              }}
              className="mt-5 font-hand text-xl underline decoration-2 underline-offset-4"
            >
              back to zero (we will not forget)
            </button>
          )}
        </div>
      </Modal>
      {burst > 0 && <Burst key={burst} reduce={reduce} onDone={clearBurst} />}
    </>
  );
}

/* ---------- b. Are you sure? ---------- */

function SureChain() {
  const { grin } = useChaos();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step !== 3) return undefined;
    const t = setTimeout(() => setStep(0), 4500);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <Tile tone="mint" icon={Trash2} kicker="destructive, ish" title="Delete nothing">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 500, damping: 26 }}
          className="flex flex-col items-start gap-3"
        >
          {step === 0 && (
            <>
              <p className="leading-snug">One button. Three confirmations. Zero consequences.</p>
              <Btn tone="tomato" icon={Trash2} onClick={() => setStep(1)}>
                Delete nothing
              </Btn>
            </>
          )}
          {step === 1 && (
            <>
              <p className="font-display text-2xl font-extrabold leading-tight">Are you sure?</p>
              <div className="flex flex-wrap gap-3">
                <Btn tone="tomato" size="sm" onClick={() => setStep(2)}>
                  Yes, sure
                </Btn>
                <Btn tone="paper" size="sm" onClick={() => setStep(0)}>
                  Hmm, no
                </Btn>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <p className="font-display text-2xl font-extrabold leading-tight">Are you REALLY sure?</p>
              <div className="flex flex-wrap gap-3">
                <Btn
                  tone="tomato"
                  size="sm"
                  onClick={() => {
                    setStep(3);
                    grin();
                  }}
                >
                  Yes, REALLY
                </Btn>
                <Btn tone="paper" size="sm" onClick={() => setStep(0)}>
                  Panic, no
                </Btn>
              </div>
            </>
          )}
          {step === 3 && (
            <p className="flex items-start gap-2 font-display text-xl font-extrabold leading-tight">
              <Check className="mt-0.5 size-6 shrink-0" strokeWidth={3.5} aria-hidden />
              Done. Nothing was deleted. As promised.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </Tile>
  );
}

/* ---------- c. Social proof ---------- */

function SocialProof() {
  const { notify } = useChaos();
  const [n, setN] = useState(0);
  return (
    <Tile tone="sky" icon={Users} kicker="trusted by someone" title="Social proof">
      <p className="leading-snug">
        People worldwide have pressed this button: <span className="font-hand text-2xl leading-none">{n}</span>{' '}
        <span className="text-ink-soft">(all you)</span>
      </p>
      <Btn
        tone="paper"
        size="sm"
        onClick={() => {
          setN((v) => v + 1);
          notify({ title: 'Someone somewhere just clicked this button.', body: 'It was you.', tone: 'meme' });
        }}
      >
        Press for social proof
      </Btn>
    </Tile>
  );
}

/* ---------- d. Download common sense ---------- */

function SadBlob() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="size-14 shrink-0">
      <circle cx="32" cy="32" r="26" className="fill-lemon stroke-ink" strokeWidth="3.5" />
      <path d="M17 22l9 4M47 22l-9 4" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="24" cy="31" r="3" className="fill-ink" />
      <circle cx="40" cy="31" r="3" className="fill-ink" />
      <path d="M22 47q10-9 20 0" fill="none" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function DownloadSense() {
  const [state, setStatus] = useState('idle'); // idle | running | wait | error
  const [pct, setPct] = useState(0);
  // The bar parks at 99% and flips to "One second..." by itself.
  const status = state === 'running' && pct >= 99 ? 'wait' : state;

  useEffect(() => {
    if (status === 'running') {
      const t = setInterval(() => setPct((p) => Math.min(99, p + 3)), 40);
      return () => clearInterval(t);
    }
    if (status === 'wait') {
      const t = setTimeout(() => setStatus('error'), 3000);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [status]);

  const start = () => {
    setPct(0);
    setStatus('running');
  };

  return (
    <Tile tone="bubble" icon={Download} kicker="free, allegedly" title="Download common sense">
      {status === 'idle' && (
        <>
          <p className="leading-snug">Fast. Free. Mostly unavailable.</p>
          <Btn tone="lemon" size="sm" icon={Download} onClick={start}>
            Download common sense
          </Btn>
        </>
      )}
      {(status === 'running' || status === 'wait') && (
        <div className="w-full">
          <div
            role="progressbar"
            aria-label="Downloading common sense"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            className="h-6 w-full overflow-hidden rounded-full border-3 border-ink bg-paper"
          >
            <div className="h-full origin-left bg-mint" style={{ transform: `scaleX(${pct / 100})` }} />
          </div>
          <p className="mt-2 font-hand text-2xl leading-none">{status === 'wait' ? 'One second...' : `${pct}%`}</p>
        </div>
      )}
      {status === 'error' && (
        <motion.div
          initial={{ scale: 0.7, rotate: -4 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 460, damping: 18 }}
          role="alert"
          className="flex w-full flex-col items-start gap-3 rounded-blob-sm border-3 border-ink bg-paper p-4 shadow-toon-sm"
        >
          <div className="flex items-center gap-3">
            <SadBlob />
            <p className="font-display text-xl font-extrabold leading-tight">Error 404: Common Sense Not Found.</p>
          </div>
          <Btn tone="tomato" size="sm" onClick={start}>
            Retry
          </Btn>
        </motion.div>
      )}
    </Tile>
  );
}

/* ---------- e. Task Manager ---------- */

function TaskManager() {
  const { flags, setFlag, eggs, eggsFound, eggCount } = useChaos();
  const close = () => setFlag('taskManagerOpen', false);
  return (
    <>
      <Tile tone="lilac" icon={ListChecks} kicker="productivity, sort of" title="Task Manager">
        <p className="leading-snug">
          {eggCount} tasks. Nobody assigned them. <span className="font-hand text-2xl leading-none">{eggsFound}/{eggCount}</span> done.
        </p>
        <Btn tone="paper" size="sm" icon={ListChecks} onClick={() => setFlag('taskManagerOpen', true)}>
          Open Task Manager
        </Btn>
      </Tile>

      <Modal open={!!flags.taskManagerOpen} onClose={close} title="Task Manager" tone="paper2" size="lg">
        <div className="flex items-center gap-3">
          <div className="h-5 flex-1 overflow-hidden rounded-full border-3 border-ink bg-paper">
            <div className="h-full origin-left bg-mint transition-transform duration-500" style={{ transform: `scaleX(${eggsFound / eggCount})` }} />
          </div>
          <p className="shrink-0 font-display text-xl font-extrabold">
            {eggsFound}/{eggCount} done
          </p>
        </div>
        <ul className="mt-4 grid gap-2">
          {Object.entries(EGGS).map(([id, egg]) => {
            const found = !!eggs[id];
            return (
              <li key={id} className="flex items-start gap-3 rounded-blob-sm border-3 border-ink bg-paper p-3">
                <span
                  role="img"
                  aria-label={found ? 'Done' : 'Not done'}
                  className={cx('grid size-7 shrink-0 place-items-center rounded-md border-3 border-ink', found ? 'bg-mint' : 'bg-paper')}
                >
                  {found && <Check className="size-4" strokeWidth={4} aria-hidden />}
                </span>
                <div className="min-w-0">
                  <p className={cx('font-display font-extrabold leading-tight', found && 'line-through decoration-2')}>{egg.title}</p>
                  <p className="text-sm leading-snug text-ink-soft">{egg.hint}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 font-hand text-xl leading-tight text-ink-soft">
          The penguin was supposed to help with these. He said "not my task" and walked away.
        </p>
      </Modal>
    </>
  );
}

/* ---------- f. Premium ---------- */

function PremiumTile() {
  const { setFlag } = useChaos();
  return (
    <Tile tone="paper" icon={Crown} kicker="limited time, forever" title="Go Premium">
      <p className="leading-snug">Everything you already have, but now it costs your dignity.</p>
      <Btn tone="lemon" icon={Crown} onClick={() => setFlag('premiumOpen', true)}>
        Go Premium
      </Btn>
    </Tile>
  );
}

export default function Playground() {
  return (
    <Section
      id={SECTIONS.playground}
      title="Try our award-losing features"
      kicker="interactive demo"
      note="Every button works. That is the worst part."
      tone="paper2"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Why67 />
        <SureChain />
        <SocialProof />
        <DownloadSense />
        <TaskManager />
        <PremiumTile />
      </div>
    </Section>
  );
}

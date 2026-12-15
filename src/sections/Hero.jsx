// Hero: premium-SaaS hero parody. Moving button, floating "dashboard" widgets, fake logo strip.
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Armchair, Fingerprint } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Arrow, Btn, Card, Sparkle, Squiggle, Sticker, Six7, Tooltip } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';
import { SECTIONS } from '../lib/config.js';
import { cx } from '../lib/cx.js';

const CONFETTI_TONES = ['bg-tomato', 'bg-lemon', 'bg-mint', 'bg-lilac', 'bg-sky', 'bg-bubble'];
const SPARKLE_TONES = ['text-lemon', 'text-bubble', 'text-mint'];
const MAX_DODGES = 4;
const DODGE_RADIUS = 120;

/** One parallax layer: shifts a little with the pointer, enters with a bounce once the app has booted. */
function Layer({ mx, my, depth, booted, rotate = 0, delay = 0, className, children }) {
  const x = useTransform(mx, [-1, 1], [-depth, depth]);
  const y = useTransform(my, [-1, 1], [-depth, depth]);
  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.6, rotate: rotate * 3 }}
      animate={booted ? { opacity: 1, scale: 1, rotate } : { opacity: 0, scale: 0.6, rotate: rotate * 3 }}
      transition={{ type: 'spring', stiffness: 260, damping: 16, delay: booted ? delay : 0 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ChartCard({ booted }) {
  return (
    <Card tone="paper" className="p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-lg font-extrabold leading-none tracking-tight">Productivity</h3>
        <span className="font-hand text-xl leading-none text-tomato">(only goes down)</span>
      </div>
      <svg viewBox="0 0 220 110" className="mt-3 w-full" role="img" aria-label="A chart that only goes down">
        <path d="M12 8v92h204" fill="none" className="stroke-ink" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 30h204M12 54h204M12 78h204" fill="none" className="stroke-ink/15" strokeWidth="2" strokeDasharray="4 6" />
        <motion.path
          d="M24 20L58 34L92 28L126 58L160 72L200 94"
          fill="none"
          className="stroke-tomato"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: booted ? 1 : 0 }}
          transition={{ duration: 1.6, delay: 0.8, ease: 'easeOut' }}
        />
        {[
          [24, 20],
          [58, 34],
          [92, 28],
          [126, 58],
          [160, 72],
          [200, 94],
        ].map(([cx0, cy0]) => (
          <circle key={cx0} cx={cx0} cy={cy0} r="5" className="fill-lemon stroke-ink" strokeWidth="2.5" />
        ))}
      </svg>
    </Card>
  );
}

function PieCard() {
  return (
    <Card tone="lilac" className="flex flex-col items-center p-4 text-center">
      <div className="relative size-24 sm:size-28">
        <svg viewBox="0 0 100 100" className="size-full animate-spin-slow" aria-hidden>
          <circle cx="50" cy="50" r="45" className="fill-sky stroke-ink" strokeWidth="3.5" />
          <path d="M50 50L50 5A45 45 0 0 1 89 27.5Z" className="fill-lemon stroke-ink" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M50 50L89 72.5A45 45 0 0 1 50 95Z" className="fill-tomato stroke-ink" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M50 50L11 72.5A45 45 0 0 1 11 27.5Z" className="fill-mint stroke-ink" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
        <span className="absolute inset-0 grid place-items-center">
          <span className="rounded-md border-3 border-ink bg-paper px-1.5 font-display text-lg font-extrabold leading-tight">100%</span>
        </span>
      </div>
      <p className="mt-3 font-display text-base font-extrabold leading-tight">confusion</p>
      <p className="font-hand text-lg leading-none">(every slice)</p>
    </Card>
  );
}

function KpiCard() {
  return (
    <Card tone="lemon" className="p-4 sm:p-5">
      <p className="text-sm font-bold uppercase tracking-wider">Time wasted</p>
      <p className="mt-1 font-display text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">
        67<span className="ml-1 text-2xl">h</span>
      </p>
      <p className="mt-2 inline-block rounded-md border-2 border-ink bg-mint px-2 py-0.5 text-sm font-bold">+67% vs last 67 h</p>
    </Card>
  );
}

function SofaCard() {
  const { notify, play } = useChaos();
  return (
    <Tooltip content="Don't get too comfortable." className="w-full">
      <button
        type="button"
        onClick={() => {
          play('pop');
          notify({ title: 'Sit down. Relax.', body: 'The product is not ready, but the sofa is.', tone: 'meme' });
        }}
        className="flex w-full items-center gap-4 rounded-blob border-3 border-ink bg-mint p-4 text-left shadow-toon transition-transform duration-150 ease-spring hover:-translate-y-0.5 active:translate-y-1"
        aria-label="Comfort module. Click to sit down."
      >
        <svg viewBox="0 0 120 80" className="w-24 shrink-0 sm:w-28" aria-hidden>
          <rect x="14" y="12" width="92" height="40" rx="16" className="fill-bubble stroke-ink" strokeWidth="3.5" />
          <rect x="4" y="34" width="30" height="34" rx="12" className="fill-grape stroke-ink" strokeWidth="3.5" />
          <rect x="86" y="34" width="30" height="34" rx="12" className="fill-grape stroke-ink" strokeWidth="3.5" />
          <rect x="28" y="40" width="64" height="26" rx="10" className="fill-lilac stroke-ink" strokeWidth="3.5" />
          <path d="M22 70v8M98 70v8" className="stroke-ink" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="53" r="2.5" className="fill-ink" />
        </svg>
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 font-display text-lg font-extrabold leading-tight">
            <Armchair className="size-5 shrink-0" strokeWidth={2.6} aria-hidden /> Comfort Module
          </span>
          <span className="font-hand text-xl leading-tight">beanbag-as-a-service</span>
        </span>
      </button>
    </Tooltip>
  );
}

const WORDMARKS = [
  { name: 'Delulu Inc.', cls: 'font-display font-extrabold tracking-tight', mark: 'rounded-full bg-bubble' },
  { name: 'CONFUSION LABS', cls: 'font-display text-sm font-extrabold uppercase tracking-widest', mark: 'rotate-45 rounded-sm bg-lemon' },
  { name: 'Regret Cloud', cls: 'font-hand text-2xl font-bold leading-none', mark: 'rounded-t-full bg-sky' },
  { name: 'lag & sons', cls: 'font-display font-extrabold lowercase tracking-tight', mark: 'rounded-sm bg-mint' },
  { name: 'VibeCheck Ltd', cls: 'font-display text-sm font-extrabold uppercase', mark: 'rounded-full bg-lilac' },
];

export default function Hero() {
  const { booted, grin, discover, notify, play, react, setFlag, L } = useChaos();
  const reduce = useReducedMotion();

  const heroRef = useRef(null);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const dodges = useRef(0);
  const lastDodge = useRef(0);
  const pos = useRef({ x: 0, y: 0 });
  const timers = useRef([]);

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [flipped, setFlipped] = useState(false);
  const [tired, setTired] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const [stamp, setStamp] = useState(false);
  const [wobble, setWobble] = useState(0);
  const [message, setMessage] = useState('');

  const later = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  }, []);
  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const moveTo = useCallback((p) => {
    pos.current = p;
    setOffset(p);
  }, []);

  // The dodge. Mouse only: touch and keyboard users always get a polite button.
  useEffect(() => {
    if (reduce) return undefined;
    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || dodges.current >= MAX_DODGES) return;
      const wrap = wrapRef.current;
      const btn = btnRef.current;
      const hero = heroRef.current;
      if (!wrap || !btn || !hero) return;
      const now = performance.now();
      if (now - lastDodge.current < 450) return;
      const b = btn.getBoundingClientRect();
      const dist = Math.hypot(Math.max(b.left - e.clientX, 0, e.clientX - b.right), Math.max(b.top - e.clientY, 0, e.clientY - b.bottom));
      if (dist > DODGE_RADIUS) return;

      const w = wrap.getBoundingClientRect();
      const h = hero.getBoundingClientRect();
      const minX = Math.max(h.left, 0) + 8 - w.left;
      const maxX = Math.min(h.right, window.innerWidth) - 8 - w.right;
      const minY = Math.max(h.top, 0) + 8 - w.top;
      const maxY = Math.min(h.bottom, window.innerHeight) - 8 - w.bottom;
      const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi));

      const dx = b.left + b.width / 2 - e.clientX;
      const dy = b.top + b.height / 2 - e.clientY;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const step = 150;
      const tries = [
        [ux, uy],
        [-uy, ux],
        [uy, -ux],
        [-ux, -uy],
      ];
      let next = pos.current;
      for (const [tx, ty] of tries) {
        const cand = {
          x: clamp(pos.current.x + tx * step, minX, maxX),
          y: clamp(pos.current.y + ty * step * 0.6, Math.max(minY, -70), Math.min(maxY, 70)),
        };
        next = cand;
        if (Math.hypot(cand.x - pos.current.x, cand.y - pos.current.y) > 60) break;
      }

      lastDodge.current = now;
      dodges.current += 1;
      moveTo(next);
      play('whoosh');
      if (dodges.current >= MAX_DODGES) {
        setTired(true);
        react('The button is tired.', { sub: 'Cardio is hard. Go ahead.' });
      } else if (Math.random() < 0.25) {
        setFlipped(true);
        later(() => setFlipped(false), 1600);
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, moveTo, play, react, later]);

  const onClickMe = () => {
    const count = reduce ? 8 : 26;
    setConfetti(
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 90 + Math.random() * 130;
        return {
          id: `${Date.now()}-${i}`,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist * 0.8 - 20,
          rot: (Math.random() - 0.5) * 720,
          tone: CONFETTI_TONES[i % CONFETTI_TONES.length],
          star: i % 5 === 0,
          starTone: SPARKLE_TONES[i % SPARKLE_TONES.length],
        };
      }),
    );
    setStamp(true);
    setWobble((n) => n + 1);
    setMessage('You clicked it. Nothing happened. Beautifully.');
    notify({ title: 'SUCCESS?', body: 'You clicked it. Nothing happened. Beautifully.', tone: 'success' });
    discover('clickMe');
    grin();
    play('tada');
    moveTo({ x: 0, y: 0 });
    dodges.current = 0;
    setTired(false);
    setFlipped(false);
    later(() => setConfetti([]), 1900);
    later(() => setStamp(false), 2400);
    later(() => setMessage(''), 5000);
  };

  const mx = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const onVisualMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onVisualLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const label = tired ? 'FINE. CLICK ME' : flipped ? "DON'T CLICK ME" : 'CLICK ME';
  const shown = L(label);
  const enter = (delay) => ({
    initial: { opacity: 0, y: 36 },
    animate: booted ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 },
    transition: { type: 'spring', stiffness: 200, damping: 20, delay: booted ? delay : 0 },
  });

  return (
    <section ref={heroRef} id={SECTIONS.hero} className="relative scroll-mt-20 overflow-hidden px-4 pb-14 pt-10 sm:px-6 md:pb-20 md:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="relative min-w-0">
          <motion.div {...enter(0)} className="mb-5 flex flex-wrap items-center gap-3">
            <Sticker tone="bubble" rotate={-3}>
              Our UX designer has been temporarily suspended.
            </Sticker>
          </motion.div>

          <motion.h1
            {...enter(0.1)}
            className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight min-[400px]:text-5xl sm:text-6xl lg:text-7xl"
          >
            Productivity software that{' '}
            <span className="relative inline-block">
              <span className="font-comic font-bold text-tomato">hates</span>
              <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-ink" />
            </span>{' '}
            you back.
          </motion.h1>

          <motion.div {...enter(0.2)} className="mt-3 flex items-center gap-2 pl-1">
            <Arrow className="w-12 -rotate-[100deg] text-grape" />
            <span className="font-hand text-2xl leading-none text-grape">our designer insisted</span>
          </motion.div>

          <motion.p {...enter(0.3)} className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            Making simple things unnecessarily complicated since 2026.
          </motion.p>

          <motion.div {...enter(0.4)} className="relative mt-9">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
              <div ref={wrapRef} className="relative h-[4.5rem] w-[17rem] max-w-full sm:h-20">
                <motion.span
                  key={wobble}
                  className="block size-full"
                  animate={wobble ? { rotate: [0, -7, 7, -4, 3, 0], scale: [1, 1.12, 0.96, 1.04, 1] } : { rotate: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                  <motion.button
                    ref={btnRef}
                    type="button"
                    onClick={onClickMe}
                    animate={{ x: offset.x, y: offset.y }}
                    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                    whileTap={{ scale: 0.94 }}
                    className={cx(
                      'size-full select-none whitespace-nowrap rounded-blob border-3 border-ink bg-tomato font-display font-extrabold leading-none text-ink shadow-toon-lg',
                      'transition-shadow hover:shadow-toon-md',
                      shown.length > 15 ? 'text-base sm:text-xl' : 'text-2xl sm:text-4xl',
                    )}
                  >
                    {shown}
                  </motion.button>
                </motion.span>

                <Sparkle className="pointer-events-none absolute -right-4 -top-5 size-8 animate-wiggle text-lemon" />
                <Sparkle className="pointer-events-none absolute -bottom-5 -left-3 size-6 animate-wiggle text-mint [animation-delay:-0.7s]" />

                <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 size-0" aria-hidden>
                  {confetti.map((p) =>
                    p.star ? (
                      <motion.span
                        key={p.id}
                        className="absolute -left-4 -top-4"
                        initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                        animate={{ x: p.x, y: p.y, scale: [0, 1.4, 0.8], opacity: [1, 1, 0], rotate: p.rot }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      >
                        <Sparkle className={cx('size-8', p.starTone)} />
                      </motion.span>
                    ) : (
                      <motion.span
                        key={p.id}
                        className={cx('absolute block h-4 w-3 rounded-sm border-2 border-ink', p.tone)}
                        initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                        animate={{ x: p.x, y: [0, p.y - 40, p.y + 60], opacity: [1, 1, 0], rotate: p.rot }}
                        transition={{ duration: 1.7, ease: 'easeOut' }}
                      />
                    ),
                  )}
                </div>
              </div>

              <Btn tone="paper" size="lg" icon={Fingerprint} onClick={() => setFlag('duelOpen', true)}>
                Verify your identity
              </Btn>
            </div>

            <AnimatePresence>
              {stamp && (
                <motion.div
                  key="stamp"
                  aria-hidden
                  initial={{ scale: 3, opacity: 0, rotate: -30 }}
                  animate={{ scale: 1, opacity: 1, rotate: -9 }}
                  exit={{ scale: 1.3, opacity: 0, rotate: 8 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 16 }}
                  className="pointer-events-none absolute left-2 top-1/2 z-30 -translate-y-1/2 rounded-blob-sm border-4 border-tomato bg-paper px-4 py-1 font-display text-4xl font-extrabold tracking-tight text-tomato shadow-toon sm:px-6 sm:text-6xl"
                >
                  SUCCESS?
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-5 flex items-center gap-2 pl-6">
              <Arrow className="w-12 rotate-180 text-tomato" />
              <span className="font-hand text-2xl leading-none">This button has commitment issues.</span>
            </div>
            <p aria-live="polite" className="mt-3 min-h-7 font-bold text-grape">
              {message}
            </p>
          </motion.div>
        </div>

        <div className="relative min-w-0" onPointerMove={onVisualMove} onPointerLeave={onVisualLeave}>
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            <Layer mx={mx} my={my} depth={10} booted={booted} rotate={-2} delay={0.35} className="col-span-2">
              <div className="animate-float">
                <ChartCard booted={booted} />
              </div>
            </Layer>
            <Layer mx={mx} my={my} depth={18} booted={booted} rotate={3} delay={0.5}>
              <div className="animate-float [animation-delay:-1.2s]">
                <KpiCard />
              </div>
            </Layer>
            <Layer mx={mx} my={my} depth={24} booted={booted} rotate={-3} delay={0.6}>
              <div className="animate-float [animation-delay:-2.4s]">
                <PieCard />
              </div>
            </Layer>
            <Layer mx={mx} my={my} depth={14} booted={booted} rotate={1.5} delay={0.7} className="col-span-2">
              <div className="animate-float [animation-delay:-3.2s]">
                <SofaCard />
              </div>
            </Layer>
          </div>
        </div>
      </div>

      <motion.div
        {...enter(0.8)}
        className="mx-auto mt-14 flex max-w-6xl flex-col items-start gap-4 border-t-3 border-dashed border-ink/40 pt-6 md:mt-20 md:flex-row md:items-center md:gap-8"
      >
        <p className="shrink-0 font-hand text-2xl leading-none">
          Trusted by absolutely nobody <Six7 className="ml-1 text-base" />
        </p>
        <ul className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3">
          {WORDMARKS.map((w) => (
            <li key={w.name} className="flex items-center gap-2 text-ink-soft">
              <span aria-hidden className={cx('block size-5 border-2 border-ink', w.mark)} />
              <span className={cx('whitespace-nowrap text-ink', w.cls)}>{w.name}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

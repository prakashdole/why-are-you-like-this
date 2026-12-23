import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Crown, Menu, RotateCcw, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useChaos } from '../lib/chaos.jsx';
import { SECTIONS } from '../lib/config.js';
import { cx } from '../lib/cx.js';
import { Btn, Sparkle, Tooltip } from './ui.jsx';

const LINKS = [
  { id: 'home', label: 'Home', tip: "Don't get too comfortable." },
  { id: 'features', label: 'Features', tip: 'All of them are bad. On purpose.' },
  { id: 'login', label: 'Login', tip: 'Good luck with that.' },
  { id: 'about', label: 'About', tip: 'You already know us.' },
  { id: 'contact', label: 'Contact', tip: "Please don't." },
];
const LINK_BY_ID = Object.fromEntries(LINKS.map((l) => [l.id, l]));

/** The brand face: one eyebrow permanently raised at your choices. */
export function FaceMark({ googly = false, className }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <circle cx="32" cy="32" r="28" className="fill-lemon stroke-ink" strokeWidth="5" />
      <path d="M17 22l10 3M39 25l9-6" className="stroke-ink" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      {googly ? (
        <>
          <circle cx="24" cy="33" r="8" className="fill-paper stroke-ink" strokeWidth="3" />
          <circle cx="42" cy="33" r="8" className="fill-paper stroke-ink" strokeWidth="3" />
          <motion.circle
            r="3.5"
            className="fill-ink"
            initial={{ cx: 24, cy: 33 }}
            animate={{ cx: [21, 27, 25, 21], cy: [31, 35, 29, 31] }}
            transition={{ duration: 0.4, repeat: Infinity }}
          />
          <motion.circle
            r="3.5"
            className="fill-ink"
            initial={{ cx: 42, cy: 33 }}
            animate={{ cx: [45, 39, 41, 45], cy: [35, 31, 36, 35] }}
            transition={{ duration: 0.35, repeat: Infinity }}
          />
        </>
      ) : (
        <>
          <circle cx="24" cy="32" r="4" className="fill-ink" />
          <circle cx="42" cy="32" r="4" className="fill-ink" />
        </>
      )}
      <path d="M22 45c6-2 14-2 21 1" className="stroke-ink" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Logo() {
  const { play, discover, navigate } = useChaos();
  const [clicks, setClicks] = useState(0);
  const [wobble, setWobble] = useState(0);
  const [secret, setSecret] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = () => {
    if (secret) return;
    const n = clicks + 1;
    setWobble((w) => w + 1);
    clearTimeout(timer.current);
    if (n >= 5) {
      setClicks(0);
      setSecret(true);
      play('whoosh');
      discover('logo');
      timer.current = setTimeout(() => {
        setSecret(false);
        navigate('forbidden');
      }, 1400);
    } else {
      setClicks(n);
      play('boop');
      timer.current = setTimeout(() => setClicks(0), 4000);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="WHY ARE YOU LIKE THIS? logo"
      className="relative flex shrink-0 items-center gap-2.5 rounded-blob-sm py-1 pr-1 text-left"
    >
      <span className="relative block size-10 shrink-0 sm:size-11">
        <motion.span
          key={wobble}
          className="block size-full"
          animate={secret ? { rotate: 720, scale: [1, 1.6, 1.15] } : { rotate: [0, -16, 12, -6, 0] }}
          transition={secret ? { duration: 1.25, ease: 'easeInOut' } : { duration: 0.45 }}
        >
          <FaceMark googly={secret} className="size-full" />
        </motion.span>
        <span className="dark-target absolute -bottom-1.5 -right-3 rounded-full border-2 border-ink bg-paper px-1 text-[0.6rem] font-extrabold leading-tight text-ink">
          v6.7
        </span>
        <AnimatePresence>
          {secret &&
            Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  className="pointer-events-none absolute left-2.5 top-2.5 size-5 text-lemon"
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{ x: Math.cos(a) * 80, y: Math.sin(a) * 80, scale: 1.3, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                >
                  <Sparkle className="size-full" />
                </motion.span>
              );
            })}
        </AnimatePresence>
      </span>
      <span className="font-display text-[0.8rem] font-extrabold uppercase leading-[0.95] tracking-tight sm:text-[0.95rem]">
        Why are you
        <br />
        like this?
      </span>
      <AnimatePresence>
        {clicks >= 2 && !secret && (
          <motion.span
            key={clicks}
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 10 }}
            exit={{ scale: 0 }}
            className="absolute -top-1.5 left-7 rounded-md border-2 border-ink bg-bubble px-1 font-hand text-sm leading-none text-ink"
          >
            {clicks}/5?
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

function SecretsChip({ onDone, className }) {
  const { eggsFound, eggCount, setFlag, goSection } = useChaos();
  return (
    <button
      type="button"
      onClick={() => {
        setFlag('taskManagerOpen', true);
        goSection(SECTIONS.playground);
        onDone?.();
      }}
      className={cx(
        // No display class here: callers decide (hidden sm:inline-flex / inline-flex sm:hidden).
        'items-center gap-1.5 whitespace-nowrap rounded-full border-3 border-ink bg-lilac px-3 py-1.5 text-sm font-extrabold text-ink shadow-toon-sm transition-transform hover:-rotate-3',
        className,
      )}
    >
      <Sparkles className="size-4" strokeWidth={2.6} aria-hidden />
      Secrets{' '}
      <motion.span key={eggsFound} initial={{ scale: 1.8 }} animate={{ scale: 1 }} className="inline-block tabular-nums">
        {eggsFound}/{eggCount}
      </motion.span>
    </button>
  );
}

function IconButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full border-3 border-ink bg-paper text-ink shadow-toon-sm transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-toon active:translate-y-0.5 active:shadow-none"
    >
      {children}
    </button>
  );
}

export default function Navbar() {
  const { navigate, goSection, notify, react, sound, setSound, setFlag, reset } = useChaos();
  const [order, setOrder] = useState(() => LINKS.map((l) => l.id));
  const [menuOpen, setMenuOpen] = useState(false);
  const lastSwap = useRef(0);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const go = (id) => {
    setMenuOpen(false);
    if (id === 'about' || id === 'contact') return navigate(id);
    if (id === 'home') notify({ title: 'Taking you home.', body: 'Well. Near it.', tone: 'info' });
    goSection({ home: SECTIONS.stayHome, features: SECTIONS.features, login: SECTIONS.login }[id]);
  };

  // The twist: hovering a link sometimes makes two OTHER links swap places. The one you're on never moves.
  const shuffleNeighbours = (hovered) => {
    const now = Date.now();
    if (now - lastSwap.current < 2500 || Math.random() > 0.35) return;
    lastSwap.current = now;
    const others = order.filter((id) => id !== hovered);
    const i = Math.floor(Math.random() * (others.length - 1));
    const next = [...order];
    const a = next.indexOf(others[i]);
    const b = next.indexOf(others[i + 1]);
    [next[a], next[b]] = [next[b], next[a]];
    setOrder(next);
  };

  const toggleSound = () => {
    if (sound) {
      setSound(false);
      notify({ title: 'Sound off.', body: 'Peace has been restored. Temporarily.', tone: 'info' });
    } else {
      setSound(true);
      react('BRO TURNED THE SOUND ON. BRAVE.');
    }
  };

  const openPremium = () => {
    setMenuOpen(false);
    setFlag('premiumOpen', true);
  };

  return (
    <header className="sticky top-0 z-30 border-b-3 border-ink bg-paper">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6">
        <Logo />

        <LayoutGroup>
          <ul className="hidden items-center gap-1 lg:flex">
            {order.map((id) => (
              <motion.li key={id} layout transition={{ type: 'spring', stiffness: 520, damping: 32 }}>
                <Tooltip content={LINK_BY_ID[id].tip} side="bottom">
                  <button
                    type="button"
                    onPointerEnter={() => shuffleNeighbours(id)}
                    onClick={() => go(id)}
                    className="rounded-blob-sm border-3 border-transparent px-3 py-1.5 font-display text-[0.95rem] font-bold transition-colors hover:border-ink hover:bg-lemon"
                  >
                    {LINK_BY_ID[id].label}
                  </button>
                </Tooltip>
              </motion.li>
            ))}
          </ul>
        </LayoutGroup>

        <div className="flex items-center gap-2">
          <SecretsChip className="hidden sm:inline-flex" />
          <div className="hidden items-center gap-2 lg:flex">
            <Btn tone="lemon" size="sm" icon={Crown} onClick={openPremium}>
              Go Premium
            </Btn>
            <Tooltip content={sound ? 'Sound: on. Brave.' : 'Sound: off (recommended)'} side="bottom" align="end">
              <IconButton label={sound ? 'Turn sound off' : 'Turn sound on'} onClick={toggleSound}>
                {sound ? <Volume2 className="size-5" strokeWidth={2.6} /> : <VolumeX className="size-5" strokeWidth={2.6} />}
              </IconButton>
            </Tooltip>
            <Tooltip content="Replay the whole experience" side="bottom" align="end">
              <IconButton label="Replay the whole experience" onClick={reset}>
                <RotateCcw className="size-5" strokeWidth={2.6} />
              </IconButton>
            </Tooltip>
          </div>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-blob-sm border-3 border-ink bg-lemon px-3 py-2 text-sm font-extrabold text-ink shadow-toon-sm lg:hidden"
          >
            {menuOpen ? <X className="size-4" strokeWidth={3} aria-hidden /> : <Menu className="size-4" strokeWidth={3} aria-hidden />}
            Menu<span className="hidden min-[360px]:inline">&nbsp;(probably)</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-x-0 bottom-0 top-16 bg-ink/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className="absolute inset-x-0 top-full border-b-3 border-ink bg-paper px-4 pb-5 pt-3 lg:hidden"
            >
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {order.map((id) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => go(id)}
                      className="flex w-full items-baseline justify-between gap-3 rounded-blob-sm border-3 border-ink bg-paper px-4 py-3 text-left font-display text-lg font-extrabold shadow-toon-sm"
                    >
                      {LINK_BY_ID[id].label}
                      <span className="min-w-0 truncate font-hand text-lg font-normal text-ink-soft">{LINK_BY_ID[id].tip}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <SecretsChip onDone={() => setMenuOpen(false)} className="inline-flex sm:hidden" />
                <Btn tone="lemon" size="sm" icon={Crown} onClick={openPremium}>
                  Go Premium
                </Btn>
                <Btn tone="paper" size="sm" icon={sound ? Volume2 : VolumeX} onClick={toggleSound} sound={null} translate={false}>
                  {sound ? 'Sound: on (brave)' : 'Sound: off (recommended)'}
                </Btn>
                <Btn tone="paper" size="sm" icon={RotateCcw} onClick={reset}>
                  Replay
                </Btn>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

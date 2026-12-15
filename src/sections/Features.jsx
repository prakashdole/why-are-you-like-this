// Features: bento grid of terrible services. Every card does something when poked.
import { motion, useReducedMotion } from 'framer-motion';
import { Cookie, Crown, Gauge, KeyRound, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Btn, Card, Section, Sticker, Toggle } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';
import { SECTIONS } from '../lib/config.js';
import { cx, pick } from '../lib/cx.js';

/** Scroll-in wrapper with a tiny resting tilt. */
function Pop({ className, tilt = 0, delay = 0, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: tilt * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
      className={cx('h-full', className)}
    >
      {children}
    </motion.div>
  );
}

function CardHead({ icon: Icon, title }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <h3 className="font-display text-2xl font-extrabold leading-[1.05] tracking-tight">{title}</h3>
      {Icon && (
        <span className="grid size-10 shrink-0 place-items-center rounded-full border-3 border-ink bg-paper">
          <Icon className="size-5" strokeWidth={2.6} aria-hidden />
        </span>
      )}
    </div>
  );
}

/* 1. Infinite Loading: the bar reaches 99% and starts over, forever. "Speed up" restarts it. */
function InfiniteLoading() {
  const { notify, play } = useChaos();
  const [run, setRun] = useState(0);
  return (
    <Card tone="sky" className="flex h-full flex-col p-6">
      <CardHead icon={Gauge} title="Infinite Loading" />
      <p className="mt-2 max-w-md leading-relaxed">Our spinner has been spinning since 2026. It likes the attention.</p>
      <div className="mt-6 h-7 overflow-hidden rounded-full border-3 border-ink bg-paper">
        <motion.div
          key={run}
          className="h-full border-r-3 border-ink bg-tomato"
          initial={{ width: '0%' }}
          animate={{ width: ['0%', '99%', '99%'] }}
          transition={{ duration: 6, times: [0, 0.85, 1], repeat: Infinity, repeatDelay: 0.8, ease: 'easeOut' }}
        />
      </div>
      <p className="mt-2 font-hand text-2xl leading-none">99% (forever)</p>
      <div className="mt-auto pt-5">
        <Btn
          tone="lemon"
          size="sm"
          onClick={() => {
            setRun((n) => n + 1);
            play('whoosh');
            notify({ title: 'Speeding up...', body: 'By starting over. Obviously.', tone: 'info' });
          }}
        >
          Speed it up
        </Btn>
      </div>
    </Card>
  );
}

/* 2. AI-Powered Confusion */
const AI_ANSWERS = [
  'The answer is yes, but also blue.',
  'I have replaced your question with a better one: why?',
  'As an AI, I am also confused. Welcome to the team.',
  'Have you tried turning your problem into a feature?',
  '42. Sorry, 67.',
  'Great question. Terrible timing.',
  'I asked another AI. It left me on read.',
];

function AiConfusion() {
  const { play } = useChaos();
  const [answer, setAnswer] = useState('');
  const [n, setN] = useState(0);
  const ask = () => {
    play('pop');
    let next = pick(AI_ANSWERS);
    while (next === answer) next = pick(AI_ANSWERS);
    setAnswer(next);
    setN((c) => c + 1);
  };
  return (
    <Card tone="lilac" className="flex h-full flex-col p-6">
      <CardHead icon={Sparkles} title="AI-Powered Confusion" />
      <p className="mt-2 max-w-md leading-relaxed">Powered by a large language model that has never once been right on purpose.</p>
      <div className="mt-5 min-h-[4.5rem] rounded-blob-sm border-3 border-dashed border-ink bg-paper p-3" aria-live="polite">
        {answer ? (
          <motion.p key={n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="font-bold leading-snug">
            {answer}
          </motion.p>
        ) : (
          <p className="font-hand text-2xl leading-tight text-ink-soft">Ask it anything. No typing needed. Just vibes.</p>
        )}
      </div>
      <div className="mt-auto pt-5">
        <Btn tone="paper" size="sm" icon={Sparkles} onClick={ask}>
          Ask the AI
        </Btn>
      </div>
    </Card>
  );
}

/* 3. Cloud-Based Regret */
function CloudRegret() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  return (
    <Card tone="mint" className="flex h-full flex-col p-6">
      <CardHead title="Cloud-Based Regret" />
      <div className="relative mx-auto mt-4 h-28 w-40" aria-hidden>
        <svg viewBox="0 0 160 80" className="absolute inset-x-0 top-0 w-full">
          <path
            d="M40 66a22 22 0 0 1-2-44 30 30 0 0 1 57-6 26 26 0 0 1 31 20 20 20 0 0 1-6 30z"
            className={cx('stroke-ink transition-colors', on ? 'fill-lilac' : 'fill-paper')}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="62" cy="40" r="3" className="fill-ink" />
          <circle cx="92" cy="40" r="3" className="fill-ink" />
          <path d={on ? 'M66 54q11-8 22 0' : 'M66 52q11 8 22 0'} fill="none" className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
        </svg>
        {on &&
          [28, 52, 76, 100, 124].map((left, i) => (
            <motion.span
              key={left}
              className="absolute top-[68px] h-4 w-1.5 rounded-full border-2 border-ink bg-sky"
              style={{ left }}
              initial={{ y: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { y: [0, 36], opacity: [1, 0] }}
              transition={{ duration: 1, repeat: reduce ? 0 : Infinity, delay: i * 0.18, ease: 'easeIn' }}
            />
          ))}
      </div>
      <p className="mt-2 min-h-12 leading-snug" aria-live="polite">
        {on ? 'Syncing regret across 67 devices. Please do not look back.' : 'Your regret, safely stored somewhere you cannot reach.'}
      </p>
      <div className="mt-auto pt-4">
        <Toggle checked={on} onChange={setOn} label="Enable regret sync" />
      </div>
    </Card>
  );
}

/* 4. Enterprise-Grade Cookie Banners: flip for the fine print */
function CookieFlip() {
  const { play } = useChaos();
  const [flipped, setFlipped] = useState(false);
  const face = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' };
  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => {
        play('pop');
        setFlipped((f) => !f);
      }}
      className="block h-full min-h-[17rem] w-full text-left [perspective:1000px]"
    >
      <motion.span
        className="relative block h-full min-h-[17rem] w-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 160, damping: 16 }}
      >
        <Card tone="lemon" className="absolute inset-0 flex flex-col p-6" style={face} aria-hidden={flipped}>
          <CardHead icon={Cookie} title="Enterprise-Grade Cookie Banners" />
          <p className="mt-3 leading-relaxed">Now with 67 mandatory preferences and a decline button that means accept.</p>
          <span className="mt-auto pt-4 font-hand text-2xl leading-none">tap to read the fine print</span>
        </Card>
        <Card tone="ink" className="absolute inset-0 flex flex-col p-6" style={{ ...face, transform: 'rotateY(180deg)' }} aria-hidden={!flipped}>
          <p className="font-hand text-2xl leading-none text-lemon">The fine print</p>
          <p className="mt-3 text-sm leading-relaxed">
            By reading this you accepted 14 cookies, 3 of them emotional. You may withdraw consent by never having visited.
          </p>
          <span className="mt-auto pt-4 font-hand text-xl leading-none">tap to unread</span>
        </Card>
      </motion.span>
    </button>
  );
}

/* 5. Real-Time Disappointment: a live counter, with a manual top-up */
function Disappointment() {
  const { play, notify } = useChaos();
  const [count, setCount] = useState(6700);
  useEffect(() => {
    const id = setInterval(() => setCount((c) => c + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <Card tone="bubble" className="flex h-full flex-col p-6">
      <CardHead title="Real-Time Disappointment" />
      <p className="mt-2 leading-snug">Disappointments served today</p>
      <p className="mt-1 font-display text-5xl font-extrabold leading-none tracking-tight tabular-nums" aria-live="off">
        {count.toLocaleString('en-IN')}
      </p>
      <div className="mt-auto pt-5">
        <Btn
          tone="paper"
          size="sm"
          onClick={() => {
            play('sad');
            setCount((c) => c + 67);
            notify({ title: '+67 disappointments', body: 'Delivered on time. As always.', tone: 'warn' });
          }}
        >
          Disappoint me now
        </Btn>
      </div>
    </Card>
  );
}

/* 6. Password rules: three can be met, the fourth cannot */
const RULES = [
  { id: 'six7', text: 'Must contain a 67', test: (v) => v.includes('67') },
  { id: 'len', text: 'Must be at least 17 characters', test: (v) => v.length >= 17 },
  { id: 'haiku', text: 'Must contain a haiku (3 lines, use / for line breaks)', test: (v) => v.split('/').filter((s) => s.trim()).length >= 3 },
  { id: 'old', text: 'Must differ from your last 67 passwords', test: () => false },
];

function PasswordRules() {
  const [value, setValue] = useState('');
  const passed = RULES.filter((r) => r.test(value)).length;
  return (
    <Card tone="paper" className="flex h-full flex-col p-6">
      <CardHead icon={KeyRound} title="Password Rules That Care" />
      <form className="mt-4" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="feat-pass" className="text-sm font-bold">
          Create a password <span className="font-hand text-xl text-ink-soft">(don't type anything real)</span>
        </label>
        <input
          id="feat-pass"
          type="text"
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="roses / are / 67"
          className="mt-2 w-full rounded-blob-sm border-3 border-ink bg-paper-2 px-4 py-3 font-bold shadow-toon-sm placeholder:text-ink-soft/60"
        />
      </form>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {RULES.map((r) => {
          const ok = r.test(value);
          return (
            <li key={r.id} className={cx('flex items-start gap-2 rounded-lg border-2 border-ink px-3 py-2 text-sm font-bold leading-snug', ok ? 'bg-mint' : 'bg-paper')}>
              <span aria-hidden className={cx('mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border-2 border-ink text-[0.6rem] leading-none', ok ? 'bg-ink text-paper' : 'bg-tomato')}>
                {ok ? '✓' : ''}
              </span>
              <span>
                {r.text}
                <span className="sr-only">{ok ? ' (met)' : ' (not met)'}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 font-hand text-2xl leading-none" aria-live="polite">
        {passed === RULES.length - 1 ? 'So close. It still is not good enough.' : `${passed}/${RULES.length} rules. Keep going. Nobody is proud yet.`}
      </p>
    </Card>
  );
}

/* 7. Upgrade */
function UpgradeCard() {
  const { setFlag } = useChaos();
  return (
    <Card tone="grape" shadow="lg" className="flex h-full flex-col p-6">
      <CardHead icon={Crown} title="Premium Pain™" />
      <p className="mt-2 leading-relaxed">Same features. 67% more regret. Cancel anytime (you cannot).</p>
      <div className="mt-auto pt-5">
        <Btn tone="lemon" size="md" onClick={() => setFlag('premiumOpen', true)}>
          Upgrade
        </Btn>
      </div>
    </Card>
  );
}

export default function Features() {
  return (
    <Section
      id={SECTIONS.features}
      kicker="what we sell"
      title="Our terrible services"
      note="Seven premium-grade ways to waste an afternoon. Every one of them works, which is the worrying part."
    >
      <p className="common-sense mb-8 -mt-6">
        <Sticker tone="tomato" rotate={2}>
          Common sense detected. Please lower it immediately.
        </Sticker>
      </p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
        <Pop className="lg:col-span-3" tilt={-0.8}>
          <InfiniteLoading />
        </Pop>
        <Pop className="lg:col-span-3" tilt={0.8} delay={0.05}>
          <AiConfusion />
        </Pop>
        <Pop className="lg:col-span-2" tilt={0.6}>
          <CloudRegret />
        </Pop>
        <Pop className="lg:col-span-2" tilt={-0.6} delay={0.05}>
          <CookieFlip />
        </Pop>
        <Pop className="md:col-span-2 lg:col-span-2" tilt={0.8} delay={0.1}>
          <Disappointment />
        </Pop>
        <Pop className="md:col-span-2 lg:col-span-4" tilt={-0.5}>
          <PasswordRules />
        </Pop>
        <Pop className="md:col-span-2 lg:col-span-2" tilt={1} delay={0.05}>
          <UpgradeCard />
        </Pop>
      </div>
    </Section>
  );
}

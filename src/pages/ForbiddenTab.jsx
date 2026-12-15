// THE FORBIDDEN TAB: a gallery of original meme doodles, a fake leaderboard, one giant button and a secret.
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PageShell, Sparkle } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';

// The page is dark ink, so cards get paper outlines and lemon hard shadows instead of the usual ink ones.
const CARD = 'rounded-blob border-3 border-paper shadow-[6px_6px_0_0_var(--color-lemon)]';
const FOREVER = { repeat: Infinity, ease: 'easeInOut' };

/* ---------- Gallery art (original SVG, aria-hidden) ---------- */

function Hand({ cx, delay, reduce }) {
  return (
    <motion.g
      animate={reduce ? undefined : { y: [0, -16, 0] }}
      transition={{ ...FOREVER, duration: 0.9, delay }}
    >
      <rect x={cx - 20} y="44" width="40" height="44" rx="14" strokeWidth="3.5" className="fill-lemon stroke-ink" />
      {[-15, -5, 5, 15].map((dx) => (
        <rect key={dx} x={cx + dx - 3.5} y="22" width="7" height="30" rx="3.5" strokeWidth="3" className="fill-lemon stroke-ink" />
      ))}
      <ellipse cx={cx + (cx < 100 ? 22 : -22)} cy="66" rx="6" ry="12" strokeWidth="3" className="fill-lemon stroke-ink" />
    </motion.g>
  );
}

function ArtSixSeven({ reduce }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden className="h-full w-full">
      <Hand cx={64} delay={0} reduce={reduce} />
      <Hand cx={136} delay={0.45} reduce={reduce} />
      <text x="64" y="112" textAnchor="middle" className="fill-ink font-display text-2xl font-extrabold">6</text>
      <text x="136" y="112" textAnchor="middle" className="fill-ink font-display text-2xl font-extrabold">7</text>
    </svg>
  );
}

function ArtPenguin({ reduce }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden className="h-full w-full">
      <polygon points="100,98 138,34 176,98" strokeWidth="3" strokeLinejoin="round" className="fill-lilac stroke-ink" />
      <polygon points="130,98 164,48 200,98" strokeWidth="3" strokeLinejoin="round" className="fill-grape stroke-ink" />
      <polygon points="150,60 164,48 174,60 164,56" className="fill-paper" />
      <rect x="0" y="96" width="200" height="24" className="fill-paper" />
      <line x1="0" y1="96" x2="200" y2="96" strokeWidth="3" className="stroke-ink" />
      {[8, 22, 34].map((x) => (
        <ellipse key={x} cx={x} cy="90" rx="5" ry="8" className="fill-ink" />
      ))}
      <motion.g
        initial={{ x: reduce ? 60 : 36 }}
        animate={reduce ? undefined : { x: [36, 110] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        <motion.g animate={reduce ? undefined : { rotate: [-4, 4, -4] }} transition={{ ...FOREVER, duration: 0.5 }} style={{ originX: 0.5, originY: 1 }}>
          <ellipse cx="0" cy="80" rx="9" ry="15" strokeWidth="2.5" className="fill-ink stroke-ink" />
          <ellipse cx="2" cy="83" rx="5" ry="10" className="fill-paper" />
          <circle cx="2" cy="64" r="7" strokeWidth="2.5" className="fill-ink stroke-ink" />
          <polygon points="8,64 14,66 8,68" className="fill-lemon stroke-ink" strokeWidth="1.5" />
        </motion.g>
      </motion.g>
    </svg>
  );
}

function ArtEzhuthachan({ reduce }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden className="h-full w-full">
      <rect x="14" y="30" width="172" height="62" rx="12" strokeWidth="3.5" className="fill-paper stroke-ink" />
      <motion.path
        d="M30 62c12-16 20 16 32 0s20 16 32 0 20 16 32 0 20 16 32 0"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        className="stroke-ink"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={reduce ? undefined : { pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 4, repeat: Infinity, times: [0, 0.55, 0.85, 1] }}
      />
      <path d="M150 20l16 6-34 52-9-4z" strokeWidth="3" strokeLinejoin="round" className="fill-tomato stroke-ink" />
      <path d="M123 74l9 4-6 10z" strokeWidth="3" strokeLinejoin="round" className="fill-ink stroke-ink" />
    </svg>
  );
}

function ArtHuss({ reduce }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden className="h-full w-full">
      <rect x="0" y="100" width="200" height="20" className="fill-paper" />
      <line x1="0" y1="100" x2="200" y2="100" strokeWidth="3" className="stroke-ink" />
      {[150, 172, 192].map((x, i) => (
        <g key={x}>
          <polygon points={`${x - 6},62 ${x},46 ${x + 6},62`} strokeWidth="2.5" strokeLinejoin="round" className="fill-bubble stroke-ink" />
          <rect x={x - 6} y="62" width="12" height="12" strokeWidth="2.5" className={i % 2 ? 'fill-sky stroke-ink' : 'fill-mint stroke-ink'} />
          <rect x={x - 5} y="74" width="10" height="26" strokeWidth="2.5" className="fill-lilac stroke-ink" />
        </g>
      ))}
      <motion.g animate={reduce ? undefined : { y: [0, 2, 0] }} transition={{ ...FOREVER, duration: 0.6 }}>
        <rect x="42" y="20" width="26" height="26" strokeWidth="3.5" className="fill-lemon stroke-ink" />
        <rect x="49" y="29" width="4" height="6" className="fill-ink" />
        <rect x="58" y="29" width="4" height="6" className="fill-ink" />
        <rect x="46" y="48" width="18" height="30" strokeWidth="3.5" className="fill-tomato stroke-ink" />
        <rect x="64" y="52" width="22" height="9" strokeWidth="3" className="fill-tomato stroke-ink" />
        <rect x="46" y="78" width="8" height="22" strokeWidth="3" className="fill-ink stroke-ink" />
        <rect x="58" y="78" width="8" height="22" strokeWidth="3" className="fill-ink stroke-ink" />
      </motion.g>
      <motion.circle
        cx="96"
        r="9"
        strokeWidth="3"
        className="fill-tomato stroke-ink"
        initial={{ cy: 90 }}
        animate={reduce ? undefined : { cy: [90, 58, 90] }}
        transition={{ ...FOREVER, duration: 0.6 }}
      />
    </svg>
  );
}

function ArtTedhi({ reduce }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden className="h-full w-full">
      <circle cx="100" cy="62" r="50" strokeWidth="4" className="fill-lemon stroke-ink" />
      <ellipse cx="80" cy="56" rx="7" ry="9" className="fill-ink" />
      <ellipse cx="120" cy="56" rx="7" ry="9" className="fill-ink" />
      <path d="M68 42l22-2" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-ink" />
      <motion.path
        d="M108 38l26-12"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-ink"
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ ...FOREVER, duration: 1.6 }}
      />
      <path d="M76 84c16 4 36 2 52-18" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-ink" />
      <path d="M130 62l6 4" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-ink" />
    </svg>
  );
}

function ArtMoney({ reduce }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden className="h-full w-full">
      <line x1="0" y1="100" x2="200" y2="100" strokeWidth="3" className="stroke-ink" />
      <motion.g animate={reduce ? undefined : { y: [0, -4, 0] }} transition={{ ...FOREVER, duration: 0.7 }}>
        <ellipse cx="160" cy="70" rx="22" ry="26" strokeWidth="3.5" className="fill-mint stroke-ink" />
        <circle cx="168" cy="62" r="3.5" className="fill-ink" />
        <path d="M162 76c6 5 14 3 18-2" fill="none" strokeWidth="3.5" strokeLinecap="round" className="stroke-ink" />
        <rect x="150" y="94" width="8" height="8" className="fill-ink" />
        <rect x="166" y="94" width="8" height="8" className="fill-ink" />
      </motion.g>
      {[0, 1, 2, 3].map((i) => (
        <motion.g
          key={i}
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ ...FOREVER, duration: 0.9, delay: i * 0.15 }}
        >
          <circle cx={118 - i * 28} cy={84 - (i % 2) * 6} r="11" strokeWidth="3" className="fill-lemon stroke-ink" />
          <text x={118 - i * 28} y={89 - (i % 2) * 6} textAnchor="middle" className="fill-ink font-display text-sm font-extrabold">
            ₹
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

function MemeCard({ tone, title, caption, onClick, children, extra }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${CARD} group flex w-full flex-col overflow-hidden bg-paper text-left text-ink transition-transform hover:-translate-y-1 hover:-rotate-1`}
    >
      <span className={`relative block h-36 border-b-3 border-paper ${tone}`}>
        {children}
        {extra}
      </span>
      <span className="block p-4">
        <span className="block font-display text-lg font-extrabold leading-tight tracking-tight">{title}</span>
        <span className="mt-1 block text-sm leading-snug text-ink-soft">{caption}</span>
      </span>
    </button>
  );
}

/* ---------- Leaderboard ---------- */

const CONFUSED = [
  { name: 'xX_why_though_Xx', score: 6767 },
  { name: 'ask_my_mom_about_67', score: 5432 },
  { name: 'WashingtonOrBust', score: 4900 },
  { name: 'ezhuthachan_enjoyer', score: 4899 },
  { name: 'penguin_but_lost', score: 3210 },
  { name: 'is_this_the_exit', score: 1337 },
];

function Leaderboard({ eggsFound }) {
  const you = { name: 'You (still here)', score: 67 + eggsFound * 670, you: true };
  const rows = [...CONFUSED, you].sort((a, b) => b.score - a.score);
  return (
    <ol className={`${CARD} divide-y-3 divide-paper overflow-hidden bg-night text-paper`}>
      {rows.map((r, i) => (
        <li
          key={r.name}
          className={`flex items-center gap-3 px-4 py-3 ${r.you ? 'bg-lemon text-ink' : ''}`}
        >
          <span className="w-8 shrink-0 font-display text-xl font-extrabold">#{i + 1}</span>
          <span className="min-w-0 flex-1 truncate font-bold">{r.name}</span>
          <span className="shrink-0 font-hand text-2xl leading-none">{r.score.toLocaleString('en-US')}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Giant button + confetti ---------- */

const CONFETTI_TONES = ['bg-lemon', 'bg-tomato', 'bg-mint', 'bg-sky', 'bg-bubble', 'bg-lilac'];

function makeConfetti(seed) {
  return Array.from({ length: 28 }, (_, i) => {
    const angle = (i / 28) * Math.PI * 2 + Math.random() * 0.4;
    const dist = 90 + Math.random() * 150;
    return {
      id: `${seed}-${i}`,
      tone: CONFETTI_TONES[i % CONFETTI_TONES.length],
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 30,
      spin: (Math.random() - 0.5) * 720,
      round: i % 3 === 0,
    };
  });
}

function NoIdea() {
  const { L, discover, notify, grin, play } = useChaos();
  const reduce = useReducedMotion();
  const [clicks, setClicks] = useState(0);
  const [confetti, setConfetti] = useState([]);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const press = () => {
    const n = clicks + 1;
    setClicks(n);
    play('tada');
    if (!reduce) {
      setConfetti(makeConfetti(n));
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setConfetti([]), 2200);
    }
    if (n === 1) {
      discover('noIdea');
      grin('Nobody does. Welcome.');
    } else {
      notify({ title: 'Still no idea.', body: 'Honestly, same.', tone: 'meme', duration: 2400 });
    }
  };

  return (
    <div className={`${CARD} relative overflow-hidden bg-lilac px-4 py-14 text-center text-ink sm:px-8`}>
      <div className="relative z-10">
        <button
          type="button"
          onClick={press}
          className="rounded-blob border-3 border-ink bg-tomato px-5 py-5 font-display text-base font-extrabold leading-none text-ink shadow-toon-lg transition-[translate,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-toon-md active:translate-x-1 active:translate-y-1 active:shadow-none sm:px-10 sm:py-6 sm:text-2xl"
        >
          <span className="whitespace-nowrap sm:hidden">{L("NO IDEA WHAT I'M DOING")}</span>
          <span className="hidden whitespace-nowrap sm:inline">{L("I HAVE NO IDEA WHAT I'M DOING")}</span>
        </button>
        <p className="mt-6 min-h-8 font-hand text-3xl leading-none">
          {clicks > 0 ? `You and ${66 + clicks} others.` : 'Press it. Everyone else did.'}
        </p>
      </div>
      {confetti.map((p) => (
        <motion.span
          key={p.id}
          aria-hidden
          className={`absolute left-1/2 top-1/2 size-3 border-2 border-ink ${p.tone} ${p.round ? 'rounded-full' : 'rounded-sm'}`}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 90], opacity: [1, 1, 0], rotate: p.spin }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

/* ---------- Page ---------- */

export default function ForbiddenTab() {
  const { eggsFound, eggCount, react, notify, grin, play } = useChaos();
  const reduce = useReducedMotion();

  const cards = [
    {
      title: 'The 67 Hands',
      caption: 'Palms up. Bob bob. Weighs absolutely nothing.',
      tone: 'bg-sky',
      art: <ArtSixSeven reduce={reduce} />,
      onClick: () => {
        play('pop');
        notify({ title: '67.', body: 'Palms up. Scale mode. Weighing nothing, perfectly.', tone: 'meme' });
      },
    },
    {
      title: 'Lone Penguin, Far Mountains',
      caption: 'Left the colony. Has a meeting with the horizon.',
      tone: 'bg-paper-2',
      art: <ArtPenguin reduce={reduce} />,
      onClick: () => {
        play('organ');
        notify({ title: 'He is not coming back.', body: 'The mountains are far. The deadline is not his problem.', tone: 'meme' });
      },
    },
    {
      title: 'ABSOLUTE EZHUTHACHAN',
      caption: 'A poet from the 16th century is winning a comment war.',
      tone: 'bg-lemon',
      art: <ArtEzhuthachan reduce={reduce} />,
      onClick: () => react('ABSOLUTE EZHUTHACHAN.', { sub: 'Washington has left the chat.' }),
      extra: (
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 -rotate-3 whitespace-nowrap rounded-md border-3 border-ink bg-tomato px-2 py-0.5 font-display text-sm font-extrabold tracking-tight text-ink">
          ABSOLUTE EZHUTHACHAN
        </span>
      ),
    },
    {
      title: 'The Huss-Huss Baller',
      caption: 'Everybody goes out partying except me. Huss, huss, huss.',
      tone: 'bg-mint',
      art: <ArtHuss reduce={reduce} />,
      onClick: () => {
        play('huss');
        notify({ title: 'huss, huss, huss', body: 'Everyone is out partying. You are on level 67.', tone: 'meme' });
      },
    },
    {
      title: 'The Tedhi Smile',
      caption: 'One corner up. One eyebrow up. Suspiciously confident.',
      tone: 'bg-bubble',
      art: <ArtTedhi reduce={reduce} />,
      onClick: () => grin('Tedhi smile detected.'),
    },
    {
      title: 'Money Follows',
      caption: 'Maaa brothaaa. The coins are right behind him.',
      tone: 'bg-lilac',
      art: <ArtMoney reduce={reduce} />,
      onClick: () => react('MONEY FOLLOWS, MAAA BROTHAAA.', { sub: 'Jaldi the late.' }),
    },
  ];

  return (
    <PageShell title="THE FORBIDDEN TAB" tone="ink" kicker="you were told not to click the logo five times.">
      <p className="max-w-xl text-lg text-paper/80">
        Welcome to the archive. Everything here is an original doodle. Click things. Nothing is serious.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <MemeCard key={c.title} tone={c.tone} title={c.title} caption={c.caption} onClick={c.onClick} extra={c.extra}>
            {c.art}
          </MemeCard>
        ))}
      </div>

      <h2 className="mt-20 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Most Confused Visitors</h2>
      <p className="mt-2 text-paper/80">Updated never. Your score is {eggsFound} of {eggCount} secrets, converted into confusion.</p>
      <div className="mt-6 max-w-2xl">
        <Leaderboard eggsFound={eggsFound} />
      </div>

      <div className="mt-20">
        <NoIdea />
      </div>

      <div className={`${CARD} mt-20 flex items-start gap-4 bg-lemon p-6 text-ink`}>
        <Sparkle className="size-10 shrink-0 text-tomato" />
        <div>
          <p className="font-hand text-2xl leading-none text-grape">secret message</p>
          <p className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Congratulations. You have officially wasted your time.
          </p>
          <button
            type="button"
            onClick={() => grin('He saw you scroll all the way here.')}
            className="mt-4 inline-flex items-center gap-2 font-bold underline decoration-wavy decoration-2 underline-offset-4"
          >
            <Sparkles aria-hidden className="size-4" strokeWidth={2.8} />
            Claim your wasted time
          </button>
        </div>
      </div>
    </PageShell>
  );
}

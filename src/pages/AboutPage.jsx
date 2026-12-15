import { motion } from 'framer-motion';
import { Hand } from 'lucide-react';
import { useChaos } from '../lib/chaos.jsx';
import { cx } from '../lib/cx.js';
import { Btn, Card, PageShell, Six7, Sticker } from '../components/ui.jsx';

const TEAM = [
  {
    name: 'Anaya',
    role: 'Chief Confusion Officer',
    quirk: 'Has not answered a question directly since 2019.',
    hi: 'Anaya says: "It depends."',
    tone: 'bg-bubble',
    fill: 'fill-bubble',
    face: 'smirk',
  },
  {
    name: 'Rohan',
    role: 'Head of Dark Patterns (reformed)',
    quirk: 'Now only uses light patterns. Mostly.',
    hi: 'Rohan almost made you subscribe to something. He resisted. Growth.',
    tone: 'bg-sky',
    fill: 'fill-sky',
    face: 'shades',
  },
  {
    name: 'Kiran',
    role: 'The intern who designed the login',
    quirk: 'Believes passwords should be confirmed before they exist.',
    hi: 'Kiran is very proud of the login. Please do not tell him.',
    tone: 'bg-mint',
    fill: 'fill-mint',
    face: 'proud',
  },
  {
    name: 'The Penguin',
    role: 'Head of Walking Away (on leave)',
    quirk: 'Last seen heading toward the mountains.',
    hi: 'Out of office. Possibly forever. He has his own priorities.',
    tone: 'bg-lilac',
    fill: 'fill-lilac',
    face: 'penguin',
  },
];

const TIMELINE = [
  ['Jan 2026', 'Founded in a meeting that should have been an email.'],
  ['Mar 2026', 'Shipped a login form. It did not log anyone in. Celebrated anyway.'],
  ['Jun 2026', 'Raised ₹67 in seed funding. Spent it on a cookie banner.'],
  ['Dec 2026', 'Regretted.'],
];

const VALUES = [
  ['Move slow and break things.', 'bg-lemon'],
  ['The customer is always confused.', 'bg-paper'],
  ['If it works, add a confirmation dialog.', 'bg-tomato'],
];

function Avatar({ face, fill }) {
  if (face === 'penguin') {
    return (
      <svg viewBox="0 0 80 80" aria-hidden className="size-20">
        <circle cx="40" cy="40" r="36" className="fill-lilac stroke-ink" strokeWidth="4" />
        <path d="M40 14c14 0 20 14 20 30 0 14-8 22-20 22S20 58 20 44c0-16 6-30 20-30z" className="fill-ink" />
        <path d="M40 30c8 0 12 8 12 16 0 9-5 14-12 14s-12-5-12-14c0-8 4-16 12-16z" className="fill-paper" />
        <circle cx="34" cy="26" r="2.5" className="fill-paper" />
        <circle cx="46" cy="26" r="2.5" className="fill-paper" />
        <path d="M36 32l4 4 4-4z" className="fill-lemon stroke-ink" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" aria-hidden className="size-20">
      <circle cx="40" cy="40" r="36" className={cx(fill, 'stroke-ink')} strokeWidth="4" />
      {face === 'shades' ? (
        <path d="M18 32h18v8a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6zM44 32h18v8a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6zM36 34h8" className="fill-ink stroke-ink" strokeWidth="2.5" />
      ) : (
        <>
          <circle cx="29" cy="36" r="4" className="fill-ink" />
          <circle cx="51" cy="36" r="4" className="fill-ink" />
          <path d={face === 'smirk' ? 'M22 26l12 2M46 24l12-4' : 'M22 24l12 4M46 28l12-4'} className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
      <path
        d={face === 'proud' ? 'M26 52c8 10 20 10 28 0' : face === 'smirk' ? 'M28 54c8 0 16-2 24-8' : 'M30 54h20'}
        className="fill-none stroke-ink"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AboutPage() {
  const { notify, react } = useChaos();
  return (
    <PageShell title="You already know us." kicker="about us, allegedly">
      <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
        We are a small team of passionate professionals dedicated to making simple things unnecessarily complicated. You have met
        our forms. You have argued with our buttons. You already know us. Founded in 2026, valued at <Six7 /> rupees.
      </p>

      <h2 className="mt-14 font-display text-3xl font-extrabold tracking-tight">The team</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((p, i) => (
          <motion.div key={p.name} whileHover={{ rotate: i % 2 ? 1.5 : -1.5, y: -4 }}>
            <Card className="flex h-full flex-col items-start p-5">
              <Avatar face={p.face} fill={p.fill} />
              <p className="mt-3 font-display text-xl font-extrabold leading-tight">{p.name}</p>
              <p className="text-sm font-bold text-grape">{p.role}</p>
              <p className="mt-2 flex-1 text-sm text-ink-soft">{p.quirk}</p>
              <Btn
                size="sm"
                tone="paper"
                icon={Hand}
                className="mt-4"
                onClick={() => notify({ title: `${p.name} waves back.`, body: p.hi, tone: p.face === 'penguin' ? 'meme' : 'info' })}
              >
                Say hi
              </Btn>
            </Card>
          </motion.div>
        ))}
      </div>

      <h2 className="mt-16 font-display text-3xl font-extrabold tracking-tight">Our journey</h2>
      <ol className="relative mt-6 grid gap-4 border-l-3 border-ink pl-6">
        {TIMELINE.map(([when, what], i) => (
          <motion.li
            key={when}
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="relative"
          >
            <span className="absolute -left-[2.15rem] top-1.5 size-4 rounded-full border-3 border-ink bg-lemon" aria-hidden />
            <p className="font-hand text-2xl leading-none text-grape">{when}</p>
            <p className={cx('mt-1 text-lg font-bold', i === TIMELINE.length - 1 && 'font-display text-3xl font-extrabold')}>{what}</p>
          </motion.li>
        ))}
      </ol>

      <h2 className="mt-16 font-display text-3xl font-extrabold tracking-tight">Our values</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {VALUES.map(([value, tone], i) => (
          <button
            key={value}
            type="button"
            onClick={() => react(i === 0 ? 'BRO READ OUR VALUES. NOBODY DOES THAT.' : 'BRO CLICKED A VALUE. CORE MEMORY UNLOCKED.')}
            className={cx(
              'rounded-blob border-3 border-ink p-6 text-left font-display text-2xl font-extrabold leading-tight shadow-toon transition-transform hover:-rotate-1',
              tone,
            )}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="mt-14">
        <Sticker tone="bubble" rotate={-3}>
          This page took 6 months and 7 meetings.
        </Sticker>
      </div>
    </PageShell>
  );
}

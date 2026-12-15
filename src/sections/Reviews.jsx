// Reviews: 6.7 out of 10, based on 67 reviews (we wrote all of them).
import { motion } from 'framer-motion';
import { Star, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useState } from 'react';
import { Btn, Card, Section, Sticker } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';
import { SECTIONS } from '../lib/config.js';
import { cx } from '../lib/cx.js';

const FACE_BG = {
  lemon: 'bg-lemon',
  tomato: 'bg-tomato',
  mint: 'bg-mint',
  lilac: 'bg-lilac',
  sky: 'bg-sky',
  bubble: 'bg-bubble',
};

const MOUTH = {
  smile: 'h-2.5 w-5 rounded-b-full border-b-3 border-ink',
  flat: 'h-[3px] w-5 rounded-full bg-ink',
  open: 'size-3.5 rounded-full border-2 border-ink bg-tomato',
  smirk: 'h-2 w-5 -rotate-6 rounded-b-full border-b-3 border-ink',
};

const HAIR = {
  tuft: 'left-1/2 -top-2 h-3 w-6 -translate-x-1/2 rounded-t-full',
  flat: 'left-1/2 -top-1.5 h-2.5 w-9 -translate-x-1/2 rounded-t-lg',
  none: 'hidden',
};

/** A cartoon face made of three divs and some optimism. */
function Avatar({ tone, mouth = 'smile', hair = 'none', glasses = false }) {
  return (
    <span aria-hidden className={cx('relative inline-block size-16 shrink-0 rounded-full border-3 border-ink', FACE_BG[tone])}>
      <span className={cx('absolute border-2 border-ink bg-ink', HAIR[hair])} />
      <span className="absolute left-3 top-5 flex gap-3.5">
        {[0, 1].map((i) => (
          <span key={i} className={cx('block size-2 rounded-full bg-ink', glasses && 'ring-4 ring-paper')} />
        ))}
      </span>
      {glasses && <span className="absolute left-1.5 top-[1.15rem] h-0.5 w-10 bg-ink" />}
      <span className={cx('absolute left-1/2 top-9 -translate-x-1/2', MOUTH[mouth])} />
    </span>
  );
}

function Stars({ of = 7, filled }) {
  return (
    <span role="img" aria-label={`${filled} out of ${of} stars`} className="flex gap-0.5">
      {Array.from({ length: of }, (_, i) => (
        <Star key={i} aria-hidden className={cx('size-4 stroke-ink', i < filled ? 'fill-lemon' : 'fill-paper')} strokeWidth={2.4} />
      ))}
    </span>
  );
}

const REVIEWS = [
  { name: 'Priya', title: 'Professional Button Chaser', quote: 'I came to log in. I left with a new personality.', stars: 4, tone: 'bubble', mouth: 'open', hair: 'tuft', tone2: 'paper', tilt: -1.5 },
  { name: 'Arjun', title: 'Senior VP of Scrolling', quote: 'Waited 40 minutes on a loading bar. Best relationship I have had.', stars: 5, tone: 'sky', mouth: 'smile', hair: 'flat', glasses: true, tone2: 'lemon', tilt: 1.2 },
  { name: 'Meenu', title: 'Chief Vibes Auditor', quote: 'Dark mode changed exactly one thing. I respect the commitment.', stars: 7, tone: 'lilac', mouth: 'smirk', hair: 'tuft', tone2: 'paper', tilt: -0.8 },
  { name: 'Kunjappan', title: 'Retired Cookie Negotiator', quote: 'Declined the cookies four times. They came back. Like relatives.', stars: 3, tone: 'mint', mouth: 'flat', hair: 'flat', tone2: 'bubble', tilt: 1.6 },
  { name: 'Rohit', title: 'Founder of Nothing', quote: 'Best use of 67 minutes I will ever regret.', stars: 6, tone: 'lemon', mouth: 'smile', hair: 'none', glasses: true, tone2: 'paper', tilt: -1.2 },
  { name: 'Sneha', title: 'Penguin Whisperer', quote: 'The penguin walked away from me. Honestly relatable.', stars: 2, tone: 'tomato', mouth: 'open', hair: 'tuft', tone2: 'mint', tilt: 0.9 },
];

const TICKER = [
  ['"Would not recommend. Would revisit."', 4],
  ['"My productivity went to 67. Down."', 5],
  ['"The button ran away. So did I."', 3],
  ['"Absolute Ezhuthachan."', 7],
  ['"Home from work. Still here."', 4],
  ['"Jaldi the late. Perfect."', 6],
];

function TickerRow() {
  return (
    <ul className="flex shrink-0 items-center gap-4 pr-4">
      {TICKER.map(([q, n]) => (
        <li key={q} className="flex shrink-0 items-center gap-3 rounded-blob-sm border-3 border-ink bg-paper px-4 py-2 shadow-toon-sm">
          <span className="whitespace-nowrap font-bold">{q}</span>
          <Stars filled={n} />
        </li>
      ))}
    </ul>
  );
}

const YES = [
  ['Glad it was helpful.', 'It was not. We just like the click.'],
  ['Wow, thank you.', 'Your approval has been filed under "who asked".'],
  ['Helpful? Bold claim.', 'We have notified the review board. It is a cat.'],
];
const NO = [
  ['Thank you for your feedback.', 'It has been framed and thrown away.'],
  ['Noted. Ignored. Noted again.', 'Your disappointment is our favourite metric.'],
  ['We will do better.', 'We will not. But we will say we will.'],
];

function Helpful() {
  const { react, notify, play } = useChaos();
  const [yes, setYes] = useState(0);
  const [no, setNo] = useState(0);
  return (
    <Card tone="paper" className="mt-12 flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <p className="font-display text-xl font-extrabold leading-tight tracking-tight">
        Was this helpful?{' '}
        <span className="font-hand text-2xl font-normal text-ink-soft">
          ({yes} yes, {no} no, 0 opinions)
        </span>
      </p>
      <div className="flex gap-3">
        <Btn
          tone="mint"
          size="sm"
          icon={ThumbsUp}
          onClick={() => {
            const [t, s] = YES[yes % YES.length];
            setYes((n) => n + 1);
            react(t, { sub: s });
          }}
        >
          Yes
        </Btn>
        <Btn
          tone="tomato"
          size="sm"
          icon={ThumbsDown}
          sound={null}
          onClick={() => {
            const [t, b] = NO[no % NO.length];
            setNo((n) => n + 1);
            play('sad');
            notify({ title: t, body: b, tone: 'warn' });
          }}
        >
          No
        </Btn>
      </div>
    </Card>
  );
}

export default function Reviews() {
  return (
    <Section
      id={SECTIONS.reviews}
      tone="paper2"
      kicker="verified by us"
      title="Customers who survived"
      className="border-y-3 border-ink"
    >
      <div className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-center md:gap-8">
        <Card tone="lemon" shadow="lg" className="flex shrink-0 items-center gap-4 p-5">
          <span className="font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">6.7</span>
          <span className="font-display text-xl font-extrabold leading-tight">
            out of 10
            <span className="mt-1 flex gap-0.5" aria-hidden>
              {Array.from({ length: 10 }, (_, i) => (
                <Star key={i} className={cx('size-3.5 stroke-ink', i < 7 ? 'fill-tomato' : 'fill-paper')} strokeWidth={2.4} />
              ))}
            </span>
          </span>
        </Card>
        <div>
          <p className="text-lg font-bold leading-snug sm:text-xl">Based on 67 reviews (we wrote all of them).</p>
          <Sticker tone="mint" rotate={-2} className="mt-3">
            Not a single review was edited. Except all of them.
          </Sticker>
        </div>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {REVIEWS.map((r, i) => (
          <motion.li
            key={r.name}
            initial={{ opacity: 0, y: 36, rotate: r.tilt * 3 }}
            whileInView={{ opacity: 1, y: 0, rotate: r.tilt }}
            whileHover={{ rotate: 0, y: -4 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: (i % 3) * 0.07 }}
          >
            <Card tone={r.tone2} className="flex h-full flex-col gap-4 p-5">
              <div className="flex items-center gap-3">
                <Avatar tone={r.tone} mouth={r.mouth} hair={r.hair} glasses={r.glasses} />
                <div className="min-w-0">
                  <p className="font-display text-xl font-extrabold leading-tight">{r.name}</p>
                  <p className="font-hand text-xl leading-none text-ink-soft">{r.title}</p>
                </div>
              </div>
              <Stars filled={r.stars} />
              <blockquote className="font-bold leading-snug">&ldquo;{r.quote}&rdquo;</blockquote>
            </Card>
          </motion.li>
        ))}
      </ul>

      <div className="-mx-4 mt-12 overflow-hidden border-y-3 border-ink bg-lemon py-4 sm:-mx-6" aria-label="More reviews">
        <div className="marquee-track flex w-max">
          <TickerRow />
          <div aria-hidden>
            <TickerRow />
          </div>
        </div>
      </div>

      <Helpful />
    </Section>
  );
}

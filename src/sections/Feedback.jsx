// "How frustrating was your experience?" A slider, a face, and a button that makes everything worse for 4 seconds.
// The textarea is never stored: it is cleared on submit and lives only in this component.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useRef, useState } from 'react';
import { Btn, Card, Section, Slider } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';
import { SECTIONS } from '../lib/config.js';

// brow = [outer y, inner y]. mouth keeps one "M Q" shape so framer-motion can morph it.
const LEVELS = [
  {
    label: 'Peaceful',
    skin: 'fill-mint',
    brow: [70, 66],
    pupil: 6,
    mouth: 'M62 128 Q100 160 138 128',
    shake: 0,
    title: 'Suspiciously peaceful.',
    body: 'Nobody here is peaceful. We have made you worse so you fit in.',
  },
  {
    label: 'Slightly Confused',
    skin: 'fill-lemon',
    brow: [72, 64],
    pupil: 6,
    mouth: 'M66 140 Q100 128 134 140',
    shake: 0.8,
    title: 'Slightly confused. Correct.',
    body: 'You have understood exactly as much as the rest of us.',
  },
  {
    label: 'Questioning Reality',
    skin: 'fill-sky',
    brow: [78, 60],
    pupil: 3,
    mouth: 'M66 144 Q100 122 134 144',
    shake: 1.6,
    title: 'Reality is under review.',
    body: 'We have forwarded your question to the department of reality. It is also confused.',
  },
  {
    label: 'I Need A Break',
    skin: 'fill-bubble',
    brow: [60, 76],
    pupil: 4,
    mouth: 'M62 150 Q100 112 138 150',
    shake: 2.4,
    title: 'Break approved. Not granted.',
    body: 'A break has been scheduled for a date that does not exist.',
  },
  {
    label: 'Legendary Disaster',
    skin: 'fill-tomato',
    brow: [54, 80],
    pupil: 2,
    mouth: 'M58 152 Q100 100 142 152',
    shake: 3.4,
    title: 'Certified Legendary Disaster.',
    body: 'Framed copies are available. They are also a disaster.',
  },
];

function Face({ level, className }) {
  const reduce = useReducedMotion();
  const f = LEVELS[level];
  const spring = { type: 'spring', stiffness: 260, damping: 18 };
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={`Face: ${f.label}`} className={className}>
      <motion.g
        animate={reduce || !f.shake ? { rotate: 0 } : { rotate: [-f.shake, f.shake, -f.shake] }}
        transition={reduce || !f.shake ? spring : { duration: 0.7 - level * 0.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="100" cy="102" r="82" strokeWidth="5" className={`stroke-ink transition-[fill] duration-300 ${f.skin}`} />
        <motion.path
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          className="stroke-ink"
          initial={false}
          animate={{ d: `M48 ${f.brow[0]} L84 ${f.brow[1]}` }}
          transition={spring}
        />
        <motion.path
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          className="stroke-ink"
          initial={false}
          animate={{ d: `M152 ${f.brow[0]} L116 ${f.brow[1]}` }}
          transition={spring}
        />
        <circle cx="72" cy="94" r="15" strokeWidth="4" className="fill-paper stroke-ink" />
        <circle cx="128" cy="94" r="15" strokeWidth="4" className="fill-paper stroke-ink" />
        <motion.circle cx="72" cy="95" className="fill-ink" initial={false} animate={{ r: f.pupil }} transition={spring} />
        <motion.circle cx="128" cy="95" className="fill-ink" initial={false} animate={{ r: f.pupil }} transition={spring} />
        <motion.path
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          className="stroke-ink"
          initial={false}
          animate={{ d: f.mouth }}
          transition={spring}
        />
        <motion.path
          d="M166 44c8 10 12 16 12 22a12 12 0 0 1-24 0c0-6 4-12 12-22z"
          strokeWidth="3.5"
          strokeLinejoin="round"
          className="fill-paper stroke-ink"
          initial={false}
          animate={{ opacity: level === 2 || level === 3 ? 1 : 0 }}
        />
        <motion.g initial={false} animate={{ opacity: level === 4 ? 1 : 0 }}>
          <path d="M70 14c-8 8 8 12 0 20M100 8c-8 8 8 12 0 20M130 14c-8 8 8 12 0 20" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-ink" />
        </motion.g>
      </motion.g>
    </svg>
  );
}

// Temporary harmless "worse": a class on <html>, styled here, removed after ~4 s and on unmount.
const WORSE_CSS = `
html.make-worse main h2 { text-transform: uppercase; letter-spacing: 0.08em; }
@media (prefers-reduced-motion: no-preference) {
  html.make-worse main > section:nth-child(odd) { animation: worse-a 0.42s ease-in-out infinite; }
  html.make-worse main > section:nth-child(even) { animation: worse-b 0.55s ease-in-out infinite; }
}
@keyframes worse-a { 0%, 100% { rotate: -0.6deg; translate: -4px 0; } 50% { rotate: 0.6deg; translate: 4px 2px; } }
@keyframes worse-b { 0%, 100% { rotate: 0.5deg; translate: 3px 2px; } 50% { rotate: -0.5deg; translate: -3px -2px; } }
`;

export default function Feedback() {
  const { grin, discover, react, play, notify } = useChaos();
  const noteId = useId();
  const [level, setLevel] = useState(1);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const worseTimer = useRef(0);

  useEffect(
    () => () => {
      clearTimeout(worseTimer.current);
      document.documentElement.classList.remove('make-worse');
    },
    [],
  );

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setNote('');
    play('honk');
    const root = document.documentElement;
    root.classList.add('make-worse');
    clearTimeout(worseTimer.current);
    worseTimer.current = setTimeout(() => root.classList.remove('make-worse'), 4000);
    notify({ title: 'Site made worse.', body: 'Temporarily. For your feedback. You are welcome.', tone: 'warn' });
    grin();
    discover('madeWorse');
  };

  const again = () => {
    setSubmitted(false);
    setLevel(1);
  };

  const f = LEVELS[level];

  return (
    <Section
      id={SECTIONS.feedback}
      tone="sky"
      kicker="your opinion matters (to the bin)"
      title="How frustrating was your experience?"
      note="Be honest. We have emotional support software."
    >
      <style>{WORSE_CSS}</style>
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,17rem)_1fr]">
        <Card tone="paper" shadow="lg" className="mx-auto w-full max-w-[17rem] p-4">
          <Face level={level} className="w-full" />
          <p className="mt-1 text-center font-hand text-3xl leading-none">{f.label}</p>
        </Card>

        <Card tone="paper" shadow="lg" className="p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.88, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 340, damping: 22 }}
              >
                <div className="rounded-blob-sm border-3 border-dashed border-ink bg-lemon p-6 text-center">
                  <p className="font-hand text-2xl leading-none">Certificate of Frustration</p>
                  <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                    Certified {f.label}
                  </h3>
                  <p className="mt-3 font-bold">{f.title}</p>
                  <p className="mt-1 text-ink-soft">{f.body}</p>
                  <p className="mt-4 font-hand text-xl leading-none">Signed: Nobody. Valid until the page refreshes.</p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Btn tone="tomato" onClick={again}>
                    Submit again
                  </Btn>
                  <span className="text-sm text-ink-soft">The site goes back to normal in a few seconds.</span>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <Slider
                    label="Frustration level"
                    value={level}
                    min={0}
                    max={4}
                    step={1}
                    onChange={setLevel}
                    onCommit={(e) => Number(e.currentTarget.value) === 4 && react('BRO SAYS LEGENDARY DISASTER. HEADQUARTERS NOTIFIED.')}
                    display={f.label}
                    fill="var(--color-tomato)"
                  />
                  <div className="mt-4 grid grid-cols-5 gap-1">
                    {LEVELS.map((l, i) => (
                      <button
                        key={l.label}
                        type="button"
                        onClick={() => setLevel(i)}
                        aria-pressed={level === i}
                        className={`rounded-lg px-0.5 py-1 text-center text-[0.68rem] font-bold leading-tight sm:text-sm ${
                          level === i ? 'bg-ink text-paper' : 'text-ink-soft'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor={noteId} className="mb-2 block font-bold">
                    Tell us more. We won&apos;t read it.
                  </label>
                  <textarea
                    id={noteId}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    maxLength={300}
                    autoComplete="off"
                    placeholder="Vent here. Gently."
                    className="w-full resize-y rounded-blob-sm border-3 border-ink bg-paper px-4 py-3 text-base text-ink shadow-toon-sm placeholder:text-ink-soft"
                  />
                  <p className="mt-2 text-sm text-ink-soft">Don&apos;t type anything real. It is never stored or sent.</p>
                </div>

                <Btn type="submit" tone="tomato" size="lg" sound="honk">
                  Make It Worse
                </Btn>
              </motion.form>
            )}
          </AnimatePresence>
        </Card>
      </div>

      <p className="common-sense mt-10 text-center font-hand text-2xl text-ink-soft">
        common sense note: if it is making you this frustrated, you may close the tab.
      </p>
    </Section>
  );
}

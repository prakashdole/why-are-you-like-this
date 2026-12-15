// "The Impossible Login": a login card that is polite, confident and completely uncooperative.
// Privacy: nothing typed here is stored, sent or logged. State lives in this component and is wiped on retry.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bird, Eye, EyeOff, Printer, Sparkles } from 'lucide-react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Arrow, Btn, Card, Section, Sticker } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';
import { SECTIONS } from '../lib/config.js';
import { pick } from '../lib/cx.js';

const LABELS = ['Login', 'Are You Sure?', 'Not Yet', 'Think Again'];
const MAX_SHIFTS = 3;

const INPUT =
  'w-full rounded-blob-sm border-3 border-ink bg-paper px-4 py-3 text-base font-bold text-ink shadow-toon-sm placeholder:font-normal placeholder:text-ink-soft';

function Field({ id, label, note, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-bold">
        {label}
      </label>
      {children}
      {note && <p className="mt-2 text-sm leading-snug text-ink-soft">{note}</p>}
    </div>
  );
}

export default function ImpossibleLogin() {
  const { grin, discover, notify, play } = useChaos();
  const reduce = useReducedMotion();
  const uid = useId();

  const [email, setEmail] = useState('');
  const [confirm, setConfirm] = useState('');
  const [password, setPassword] = useState('');
  const [reveal, setReveal] = useState(false);
  const [done, setDone] = useState(false);
  const [label, setLabel] = useState(LABELS[0]);
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const [gaveUp, setGaveUp] = useState(false);
  const shifts = useRef(0);

  // The email field dodges the first 3 focuses, then gives up and stays put. Typing always works.
  const dodge = () => {
    if (gaveUp) return;
    if (shifts.current >= MAX_SHIFTS) {
      setShift({ x: 0, y: 0 });
      setGaveUp(true);
      return;
    }
    shifts.current += 1;
    const angle = Math.random() * Math.PI * 2;
    const dist = 8 + Math.random() * 12;
    setShift({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist });
  };

  const nextLabel = useCallback(() => setLabel((cur) => pick(LABELS.filter((l) => l !== cur))), []);
  useEffect(() => {
    if (done) return undefined;
    const t = setInterval(nextLabel, reduce ? 3600 : 1200);
    return () => clearInterval(t);
  }, [done, reduce, nextLabel]);

  const submit = (e) => {
    e.preventDefault();
    setDone(true);
    play('tada');
    grin('You almost did it.');
    discover('almostLogin');
  };

  const retry = () => {
    setEmail('');
    setConfirm('');
    setPassword('');
    setReveal(false);
    setShift({ x: 0, y: 0 });
    setGaveUp(false);
    shifts.current = 0;
    setDone(false);
  };

  const toggleReveal = () => {
    play('pop');
    setReveal((r) => !r);
  };

  return (
    <Section
      id={SECTIONS.login}
      kicker="authentication, but make it spiritual"
      title="The Impossible Login"
      note="Enter your details to experience the feeling of almost being let in."
    >
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_minmax(0,28rem)_1fr]">
        <div className="hidden flex-col items-end gap-6 pt-6 lg:flex">
          <Sticker tone="lemon" rotate={-5}>Email shifts. Not a bug. A personality.</Sticker>
          <Sticker tone="mint" rotate={3} className="max-w-[14rem]">Confirm first. Ask questions later.</Sticker>
          <Arrow className="mr-4 h-14 w-20 rotate-12 text-ink" />
        </div>

        <Card tone="paper" shadow="lg" className="relative overflow-hidden p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                className="text-center"
              >
                <Sparkles aria-hidden className="mx-auto size-10 text-grape" strokeWidth={2.4} />
                <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight">
                  Congratulations! You almost logged in.
                </h3>
                <p className="mt-3 text-ink-soft">Your session is 99% ready. The last 1% is a surprise.</p>
                <div
                  role="progressbar"
                  aria-label="Login progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={99}
                  className="mt-6 h-7 overflow-hidden rounded-full border-3 border-ink bg-paper-2 shadow-toon-sm"
                >
                  <motion.div
                    className="h-full rounded-full border-r-3 border-ink bg-mint"
                    initial={{ width: '0%' }}
                    animate={{ width: '99%' }}
                    transition={{ duration: reduce ? 0 : 1.4, ease: 'easeOut' }}
                  />
                </div>
                <p className="mt-2 font-hand text-2xl leading-none">99%. Stuck here since 2026.</p>
                <Btn tone="lemon" className="mt-6" onClick={retry}>
                  Try almost logging in again
                </Btn>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                autoComplete="off"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <motion.div animate={shift} transition={{ type: 'spring', stiffness: 420, damping: 16 }}>
                  <Field id={`${uid}-email`} label="Email">
                    <input
                      id={`${uid}-email`}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={dodge}
                      placeholder="not.your.real@email.com"
                      autoComplete="off"
                      className={INPUT}
                    />
                  </Field>
                  {gaveUp && <p className="mt-2 font-hand text-xl leading-none text-grape">The email field is tired. It stays now.</p>}
                </motion.div>

                <Field
                  id={`${uid}-confirm`}
                  label="Confirm password"
                  note="For security, please confirm your password before we show you the password field."
                >
                  <input
                    id={`${uid}-confirm`}
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Confirm something you haven't typed yet"
                    autoComplete="off"
                    className={INPUT}
                  />
                </Field>

                <AnimatePresence>
                  {confirm.length >= 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: -18, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                    >
                      <Field id={`${uid}-pw`} label="Password" note="Now enter the password you just confirmed.">
                        <div className="relative">
                          <input
                            id={`${uid}-pw`}
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="The one from before"
                            autoComplete="off"
                            className={`${INPUT} pr-14`}
                          />
                          <button
                            type="button"
                            onClick={toggleReveal}
                            aria-pressed={reveal}
                            aria-label={reveal ? 'Hide password' : 'Show password'}
                            className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border-3 border-ink bg-lemon text-ink"
                          >
                            {reveal ? <EyeOff aria-hidden className="size-4" strokeWidth={2.8} /> : <Eye aria-hidden className="size-4" strokeWidth={2.8} />}
                          </button>
                        </div>
                        {reveal && <p className="mt-2 font-hand text-2xl leading-none">••••• (trust us)</p>}
                      </Field>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Btn type="submit" tone="tomato" size="lg" sound="pop" className="w-full" onPointerEnter={nextLabel}>
                  {label}
                </Btn>

                <p className="text-center text-sm leading-snug text-ink-soft">
                  Don&apos;t type anything real. We don&apos;t store it. We can barely store our feelings.
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => notify({ title: 'So did we.', body: 'Forgot, that is. Everything.', tone: 'meme' })}
                    className="font-bold underline decoration-wavy decoration-2 underline-offset-4"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="grid gap-3 border-t-3 border-dashed border-ink pt-5 sm:grid-cols-3">
                  <Btn
                    tone="sky"
                    size="sm"
                    icon={Bird}
                    className="w-full"
                    onClick={() => notify({ title: 'Pigeon dispatched.', body: 'ETA: whenever it feels like it.', tone: 'info' })}
                  >
                    Continue with Pigeon
                  </Btn>
                  <Btn
                    tone="bubble"
                    size="sm"
                    icon={Printer}
                    className="w-full"
                    onClick={() => notify({ title: 'Fax sent.', body: 'Please wait by the machine. Do you own a machine?', tone: 'warn' })}
                  >
                    Continue with Fax
                  </Btn>
                  <Btn
                    tone="lilac"
                    size="sm"
                    icon={Sparkles}
                    className="w-full"
                    onClick={() => notify({ title: 'Vibes verified.', body: 'Immaculate. Access denied anyway.', tone: 'meme' })}
                  >
                    Continue with Vibes
                  </Btn>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Card>

        <div className="flex flex-wrap gap-4 pt-2 lg:flex-col lg:items-start lg:gap-6 lg:pt-14">
          <Sticker tone="tomato" rotate={4}>The button is not lying. It is undecided.</Sticker>
          <Sticker tone="bubble" rotate={-3}>99% is a lifestyle.</Sticker>
          <Sticker tone="lemon" rotate={5} className="lg:hidden">Email shifts. Not a bug. A personality.</Sticker>
          <Sticker tone="mint" rotate={-4} className="lg:hidden">Confirm first. Ask questions later.</Sticker>
        </div>
      </div>

      <p className="common-sense mt-10 text-center font-hand text-2xl text-ink-soft">
        common sense note: there is nothing behind this login. you could just scroll.
      </p>
    </Section>
  );
}

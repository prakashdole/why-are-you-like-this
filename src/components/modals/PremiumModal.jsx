import { AnimatePresence, motion } from 'framer-motion';
import { Check, Crown, X } from 'lucide-react';
import { useState } from 'react';
import { useChaos } from '../../lib/chaos.jsx';
import { cx } from '../../lib/cx.js';
import { Btn, Modal, Sparkle } from '../ui.jsx';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: '₹0',
    per: 'forever',
    tone: 'bg-paper',
    pitch: 'Nothing.',
    perks: [
      [false, 'Nothing'],
      [false, 'Also nothing'],
      [true, 'Unlimited regret'],
    ],
    cta: 'Stay free',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '₹67',
    per: '/month',
    tone: 'bg-lemon',
    badge: 'Most pointless',
    pitch: 'Nothing, but faster.',
    perks: [
      [true, 'Priority nothing'],
      [true, 'Nothing in 4K'],
      [true, 'Early access to future nothing'],
    ],
    cta: 'Upgrade to nothing',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Ask us',
    per: '(please don’t)',
    tone: 'bg-lilac',
    pitch: 'Nothing, with a dedicated account manager who also does nothing.',
    perks: [
      [true, 'SSO for your nothing'],
      [true, '99.99% uptime of nothing'],
      [true, 'Quarterly nothing review'],
    ],
    cta: 'Talk to sales',
  },
];

export default function PremiumModal() {
  const { flags, setFlag, notify, grin, discover, play } = useChaos();
  const [upgraded, setUpgraded] = useState(false);
  const open = Boolean(flags.premiumOpen);

  const close = () => {
    setFlag('premiumOpen', false);
    setUpgraded(false);
  };

  const later = () => {
    close();
    notify({ title: 'Maybe later.', body: "We'll ask again. Emotionally.", tone: 'info' });
  };

  const choose = (plan) => {
    if (plan.id === 'free') {
      notify({ title: 'Smart.', body: 'Free users get exactly the same nothing. Do not tell the Premium people.', tone: 'success' });
      return;
    }
    if (plan.id === 'enterprise') {
      notify({ title: 'Sales has been contacted.', body: 'They are also doing nothing. They will get back to you never.', tone: 'info' });
      return;
    }
    setUpgraded(true);
    play('tada');
    discover('premium');
    grin('He upgraded to nothing years ago.');
  };

  return (
    <Modal open={open} onClose={close} size="xl" title="Upgrade to Premium">
      <AnimatePresence mode="wait">
        {upgraded ? (
          <motion.div key="done" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative py-8 text-center">
            <motion.div
              initial={{ rotate: -30, scale: 0 }}
              animate={{ rotate: -6, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 12 }}
              className="mx-auto grid size-28 place-items-center rounded-full border-3 border-ink bg-lemon shadow-toon-lg"
            >
              <Crown className="size-14" strokeWidth={2.4} aria-hidden />
            </motion.div>
            <Sparkle className="absolute left-[30%] top-6 size-8 animate-spin-slow text-lemon" />
            <Sparkle className="absolute right-[28%] top-24 size-6 animate-spin-slow text-bubble" />
            <p className="mt-6 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">Congratulations.</p>
            <p className="mt-2 text-lg">
              You now have nothing. <span className="rounded-md bg-lemon px-1.5 font-extrabold">In gold.</span>
            </p>
            <p className="mt-1 text-sm text-ink-soft">₹0 has been charged. You are welcome to feel charged anyway.</p>
            <div className="mt-6 flex justify-center">
              <Btn tone="ink" onClick={close}>
                Enjoy nothing
              </Btn>
            </div>
          </motion.div>
        ) : (
          <motion.div key="plans" exit={{ opacity: 0 }}>
            <p className="max-w-xl text-ink-soft">Unlock absolutely nothing, starting today. Cancel anytime. There is nothing to cancel.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={cx(
                    'relative flex flex-col rounded-blob border-3 border-ink p-5 shadow-toon',
                    plan.tone,
                    plan.badge && 'md:-translate-y-2 md:shadow-toon-lg',
                  )}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 right-4 rotate-3 rounded-full border-3 border-ink bg-tomato px-3 py-0.5 text-xs font-extrabold uppercase">
                      {plan.badge}
                    </span>
                  )}
                  <p className="font-display text-xl font-extrabold">{plan.name}</p>
                  <p className="mt-2 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-extrabold tracking-tight">{plan.price}</span>
                    <span className="text-sm text-ink-soft">{plan.per}</span>
                  </p>
                  <p className="mt-2 min-h-12 text-sm font-bold">{plan.pitch}</p>
                  <ul className="mt-3 grid gap-1.5 text-sm">
                    {plan.perks.map(([yes, text]) => (
                      <li key={text} className="flex items-center gap-2">
                        {yes ? (
                          <Check className="size-4 shrink-0" strokeWidth={3} aria-hidden />
                        ) : (
                          <X className="size-4 shrink-0" strokeWidth={3} aria-hidden />
                        )}
                        {text}
                      </li>
                    ))}
                  </ul>
                  <Btn tone={plan.id === 'premium' ? 'ink' : 'paper'} size="sm" className="mt-5 w-full" onClick={() => choose(plan)}>
                    {plan.cta}
                  </Btn>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <button type="button" onClick={later} className="font-hand text-2xl underline decoration-wavy underline-offset-4 hover:text-grape">
                Maybe later
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
}

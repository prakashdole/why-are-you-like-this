// Footer: giant marquee, invisible ink, a button that begs not to be pressed, and a reset.
import { RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Btn, Six7, Sparkle } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';
import { SECTIONS } from '../lib/config.js';
import { cx } from '../lib/cx.js';

const TAGLINE = 'Making simple things unnecessarily complicated since 2026.';
const WOBBLE_MS = 2000;

// The "don't press" effect: the page content wobbles for ~2 s. Transform lives on main/footer only,
// so fixed overlays (toasts, modals, navbar) stay put.
const WOBBLE_CSS = `
@keyframes footer-wobble {
  0%, 100% { transform: rotate(0) scale(1); }
  25% { transform: rotate(-2.5deg) scale(0.97); }
  75% { transform: rotate(2.5deg) scale(0.97); }
}
html.footer-wobble main,
html.footer-wobble footer {
  animation: footer-wobble 0.5s ease-in-out 4;
  transform-origin: 50% 20vh;
}
`;

function MarqueeHalf() {
  return (
    <div className="flex shrink-0 items-center">
      {[0, 1].map((i) => (
        <div key={i} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-6 font-display text-4xl font-extrabold leading-none tracking-tight sm:text-6xl">{TAGLINE}</span>
          <Sparkle className="size-10 shrink-0 animate-spin-slow text-lemon" />
        </div>
      ))}
    </div>
  );
}

export default function Footer() {
  const { discover, notify, navigate, goSection, reset, play, L } = useChaos();
  const footerRef = useRef(null);
  const wobbleTimer = useRef(0);
  const [reached, setReached] = useState(false);
  const [wobbling, setWobbling] = useState(false);
  const [legal, setLegal] = useState(false);

  // "Bro actually reached the footer."
  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReached(true);
          discover('footer');
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [discover]);

  // Make sure the wobble can never outlive this component.
  useEffect(
    () => () => {
      clearTimeout(wobbleTimer.current);
      document.documentElement.classList.remove('footer-wobble');
    },
    [],
  );

  const dontPress = () => {
    if (wobbling) return;
    setWobbling(true);
    document.documentElement.classList.add('footer-wobble');
    play('honk');
    notify({ title: 'You clicked it. We respect your questionable decisions.', tone: 'egg' });
    discover('dontPress');
    wobbleTimer.current = setTimeout(() => {
      document.documentElement.classList.remove('footer-wobble');
      setWobbling(false);
    }, WOBBLE_MS);
  };

  const linkCls =
    'text-left font-bold underline decoration-lemon decoration-2 underline-offset-4 hover:text-lemon focus-visible:text-lemon';

  return (
    <footer ref={footerRef} id={SECTIONS.footer} className="relative overflow-hidden border-t-3 border-ink bg-ink text-paper">
      <style>{WOBBLE_CSS}</style>

      <div className="overflow-hidden border-b-3 border-paper/30 py-6" aria-hidden>
        <div className="marquee-track flex w-max">
          <MarqueeHalf />
          <MarqueeHalf />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr] md:py-20">
        <div className="min-w-0">
          <p className="font-display text-3xl font-extrabold leading-none tracking-tight sm:text-4xl">WHY ARE YOU LIKE THIS?</p>
          <p className="mt-3 max-w-sm leading-relaxed text-paper/80">{TAGLINE}</p>
          <p className="mt-6 font-hand text-2xl leading-none text-lemon" aria-live="polite">
            {reached ? 'Bro actually reached the footer.' : 'Almost there. Do not look down.'}
          </p>
          <p
            tabIndex={0}
            onPointerEnter={() => discover('footerHover')}
            onFocus={() => discover('footerHover')}
            onClick={() => discover('footerHover')}
            className="mt-5 inline-block max-w-sm cursor-help rounded-md px-1 py-0.5 text-sm font-bold text-ink transition-colors duration-300 hover:text-lemon focus-visible:text-lemon"
          >
            You found the invisible ink. Your parents would be so proud.
          </p>
        </div>

        <nav aria-label="Footer" className="min-w-0">
          <p className="font-hand text-2xl leading-none text-lemon">Places to go</p>
          <ul className="mt-4 grid gap-3">
            <li>
              <button type="button" className={linkCls} onClick={() => goSection(SECTIONS.stayHome)}>
                {L('Home')}
              </button>
            </li>
            <li>
              <button type="button" className={linkCls} onClick={() => navigate('about')}>
                {L('About')}
              </button>
            </li>
            <li>
              <button type="button" className={linkCls} onClick={() => navigate('contact')}>
                {L('Contact')}
              </button>
            </li>
            <li>
              <button
                type="button"
                className={linkCls}
                onClick={() => notify({ title: "Careers: we're not hiring, we're hiding.", body: 'Please stop looking for us.', tone: 'meme' })}
              >
                Careers: we&rsquo;re not hiring, we&rsquo;re hiding
              </button>
            </li>
          </ul>
        </nav>

        <div className="flex min-w-0 flex-col items-start gap-5">
          <Btn tone="lemon" size="sm" icon={RotateCcw} onClick={reset}>
            Replay the whole experience
          </Btn>
          <button
            type="button"
            onClick={dontPress}
            disabled={wobbling}
            className={cx(
              'rounded-lg border-2 border-dashed border-paper/60 px-3 py-2 text-sm font-bold text-paper/80 transition-colors',
              'hover:border-tomato hover:text-tomato disabled:cursor-wait disabled:opacity-60',
            )}
          >
            {L("Please don't press this.")}
          </button>
          <p className="text-sm text-paper/70">
            Made with questionable decisions. Rated <Six7 className="text-xs" /> out of nothing.
          </p>
        </div>
      </div>

      <div className="border-t-3 border-paper/30 px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setLegal(true);
              play('pop');
              notify({ title: 'Copyright? Never heard of her.', tone: 'meme' });
              discover('copyright');
            }}
            className="text-left text-sm font-bold text-paper/80 hover:text-lemon"
          >
            {legal ? 'Copyright? Never heard of her.' : '© 2026 WHY ARE YOU LIKE THIS? Inc.'}
          </button>
          <span className="font-hand text-xl leading-none text-paper/70">no rights reserved. no left either.</span>
        </div>
      </div>
    </footer>
  );
}

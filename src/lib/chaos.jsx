// One store for the whole experience: settings, memes, notifications, routes, easter eggs.
// Components talk to each other only through this (plus `flags` for small cross-component switches).
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_BRAINROT, DEFAULT_SETTINGS, EGGS, EGG_COUNT, LANGS } from './config.js';
import { prefersReducedMotion } from './cx.js';
import { playSound } from './sound.js';

const ChaosContext = createContext(null);

const ROUTES = ['about', 'contact', 'forbidden'];
const readRoute = () => {
  const r = window.location.hash.replace(/^#\/?/, '');
  return ROUTES.includes(r) ? r : 'home';
};

let uid = 0;
const nextId = () => `c${++uid}`;

export function ChaosProvider({ children, onReset }) {
  const [booted, setBooted] = useState(false);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [brainrot, setBrainrotState] = useState(DEFAULT_BRAINROT);
  const [sound, setSoundState] = useState(false);
  const [eggs, setEggs] = useState({});
  const [flags, setFlags] = useState({});
  const [toasts, setToasts] = useState([]);
  const [reaction, setReaction] = useState(null);
  const [grinState, setGrinState] = useState(null);
  const [route, setRoute] = useState(readRoute);

  const soundRef = useRef(false);
  const eggsRef = useRef({});
  const timers = useRef(new Set());
  const reactTimer = useRef(0);
  const grinTimer = useRef(0);
  const lastReact = useRef(new Map());

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      clearTimeout(reactTimer.current);
      clearTimeout(grinTimer.current);
    };
  }, []);

  const later = useCallback((fn, ms) => {
    const t = setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
    return t;
  }, []);

  const play = useCallback((name) => {
    if (soundRef.current) playSound(name);
  }, []);

  const setSound = useCallback((on) => {
    soundRef.current = on;
    setSoundState(on);
    if (on) playSound('tada');
  }, []);

  const dismissToast = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  // notify('Title') or notify({ title, body, tone: 'info'|'success'|'warn'|'meme'|'egg', icon, duration, sound })
  const notify = useCallback(
    (input, extra) => {
      const toast = typeof input === 'string' ? { title: input, ...extra } : { ...input, ...extra };
      const id = nextId();
      setToasts((list) => [...list.slice(-3), { tone: 'info', ...toast, id }]);
      play(toast.sound ?? 'pop');
      later(() => dismissToast(id), toast.duration ?? 4800);
      return id;
    },
    [dismissToast, later, play],
  );

  // Ravi Kishan energy: an over-the-top reaction card for a tiny decision.
  // The same text is ignored for 6 s so sliders cannot spam it.
  const react = useCallback(
    (text, opts = {}) => {
      const now = Date.now();
      if (now - (lastReact.current.get(text) ?? 0) < 6000) return;
      lastReact.current.set(text, now);
      setReaction({ id: nextId(), text, ...opts });
      play('drum');
      clearTimeout(reactTimer.current);
      reactTimer.current = setTimeout(() => setReaction(null), opts.duration ?? 3800);
    },
    [play],
  );

  const dismissReaction = useCallback(() => {
    clearTimeout(reactTimer.current);
    setReaction(null);
  }, []);

  // Varun Dhawan grin: the suspiciously confident "task complete" face.
  const grin = useCallback(
    (text = "He knows something you don't.", opts = {}) => {
      setGrinState({ id: nextId(), text, ...opts });
      play('boop');
      clearTimeout(grinTimer.current);
      grinTimer.current = setTimeout(() => setGrinState(null), opts.duration ?? 3800);
    },
    [play],
  );

  const dismissGrin = useCallback(() => {
    clearTimeout(grinTimer.current);
    setGrinState(null);
  }, []);

  const discover = useCallback(
    (id) => {
      if (!EGGS[id] || eggsRef.current[id]) return false;
      eggsRef.current = { ...eggsRef.current, [id]: Date.now() };
      setEggs(eggsRef.current);
      const n = Object.keys(eggsRef.current).length;
      notify({
        title: `Secret found: ${EGGS[id].title}`,
        body: n === EGG_COUNT ? 'All secrets found. Please go outside.' : `${n}/${EGG_COUNT} found. Productivity: declining.`,
        tone: 'egg',
        sound: 'tada',
      });
      return true;
    },
    [notify],
  );

  const setFlag = useCallback((key, value) => setFlags((f) => (f[key] === value ? f : { ...f, [key]: value })), []);
  const setSetting = useCallback((key, value) => setSettings((s) => ({ ...s, [key]: value })), []);
  const setBrainrot = useCallback((key, value) => setBrainrotState((s) => ({ ...s, [key]: value })), []);

  const L = useCallback(
    (label) => (typeof label === 'string' ? (LANGS[settings.lang] ?? LANGS.en).t(label) : label),
    [settings.lang],
  );

  // Hash routes (#/about, #/contact, #/forbidden) so the browser Back button always works.
  useEffect(() => {
    const sync = () => setRoute(readRoute());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const navigate = useCallback((to) => {
    if (!ROUTES.includes(to)) {
      if (window.location.hash) history.pushState(null, '', window.location.pathname + window.location.search);
      setRoute('home');
    } else if (readRoute() !== to) {
      window.location.hash = `/${to}`;
    }
  }, []);

  const goSection = useCallback(
    (id) => {
      const scroll = () =>
        document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      if (readRoute() !== 'home') {
        navigate('home');
        setTimeout(scroll, 350);
      } else scroll();
    },
    [navigate],
  );

  const reset = useCallback(() => {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'instant' });
    onReset?.();
  }, [onReset]);

  const finishBoot = useCallback(() => setBooted(true), []);

  // Settings From Hell -> CSS knobs on <html>.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--chaos-radius', String(Math.round(settings.brightness * 0.46)));
    root.style.fontSize = `${100 + (settings.volume - 5) * 5}%`;
    root.dataset.darkOne = String(settings.darkOne);
  }, [settings]);

  // Brainrot sliders -> deliberately unrelated visuals.
  useEffect(() => {
    const s = document.documentElement.style;
    s.setProperty('--tilt', `${(brainrot.confusion / 100) * 2.5}deg`);
    s.setProperty('--sense', String(brainrot.sense / 100));
    s.setProperty('--aura-scale', String(0.5 + brainrot.aura / 100));
    s.setProperty('--dot-size', `${0.8 + brainrot.delusion * 0.02}px`);
    s.setProperty('--marquee-duration', `${8 + brainrot.productivity * 0.52}s`);
  }, [brainrot]);

  const eggsFound = Object.keys(eggs).length;

  const value = useMemo(
    () => ({
      booted, finishBoot,
      settings, setSetting,
      brainrot, setBrainrot,
      sound, setSound, play,
      toasts, notify, dismissToast,
      reaction, react, dismissReaction,
      grinState, grin, dismissGrin,
      eggs, eggsFound, eggCount: EGG_COUNT, discover,
      flags, setFlag,
      route, navigate, goSection,
      L, reset,
    }),
    [booted, finishBoot, settings, setSetting, brainrot, setBrainrot, sound, setSound, play, toasts, notify, dismissToast,
      reaction, react, dismissReaction, grinState, grin, dismissGrin, eggs, eggsFound, discover, flags, setFlag, route,
      navigate, goSection, L, reset],
  );

  return <ChaosContext.Provider value={value}>{children}</ChaosContext.Provider>;
}

export function useChaos() {
  const ctx = useContext(ChaosContext);
  if (!ctx) throw new Error('useChaos must be used inside <ChaosProvider>');
  return ctx;
}

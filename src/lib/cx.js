export const cx = (...parts) => parts.filter(Boolean).join(' ');

export const pick = (list) => list[Math.floor(Math.random() * list.length)];

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

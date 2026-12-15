// STUB (owner: agent "front-door"). Replace this file entirely. Must call finishBoot() when done.
import { useEffect } from 'react';
import { useChaos } from '../lib/chaos.jsx';

export default function LoadingScreen() {
  const { finishBoot } = useChaos();
  useEffect(() => {
    const t = setTimeout(finishBoot, 300);
    return () => clearTimeout(t);
  }, [finishBoot]);
  return <div className="fixed inset-0 z-[100] grid place-items-center bg-paper font-display text-3xl font-extrabold">Loading…</div>;
}

// The 67 virus: a "67" pops up somewhere unexpected, wobbles, leaves. Capped per session.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

const rand = (a, b) => a + Math.random() * (b - a);
const SIZES = ['text-5xl', 'text-6xl', 'text-7xl'];
const COLORS = ['text-lemon', 'text-tomato', 'text-mint', 'text-sky', 'text-bubble', 'text-lilac'];
const OUTLINE = '[-webkit-text-stroke:3px_var(--color-ink)] [paint-order:stroke_fill] [text-shadow:3px_3px_0_var(--color-ink)]';

export default function Floating67() {
  const reduce = useReducedMotion();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const cap = reduce ? 6 : 20;
    const timers = new Set();
    let spawnTimer = 0;
    let spawned = 0;
    let id = 0;

    const spawn = () => {
      if (spawned >= cap) return;
      if (!document.hidden) {
        spawned += 1;
        const key = ++id;
        setItems((list) => [
          ...list,
          {
            key,
            x: rand(6, 86),
            y: rand(14, 84),
            rot: rand(-25, 25),
            size: SIZES[Math.floor(rand(0, SIZES.length))],
            color: COLORS[Math.floor(rand(0, COLORS.length))],
          },
        ]);
        const remove = setTimeout(() => {
          timers.delete(remove);
          setItems((list) => list.filter((i) => i.key !== key));
        }, 2500);
        timers.add(remove);
      }
      spawnTimer = setTimeout(spawn, reduce ? rand(25000, 45000) : rand(12000, 25000));
    };

    spawnTimer = setTimeout(spawn, rand(8000, 14000));
    return () => {
      clearTimeout(spawnTimer);
      timers.forEach(clearTimeout);
    };
  }, [reduce]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <AnimatePresence>
        {items.map((i) => (
          <motion.span
            key={i.key}
            style={{ left: `${i.x}%`, top: `${i.y}%` }}
            initial={{ scale: 0, rotate: i.rot - 20, opacity: 1 }}
            animate={
              reduce
                ? { scale: 1, rotate: i.rot, opacity: 1 }
                : { scale: [0, 1.3, 1], rotate: [i.rot - 12, i.rot + 12, i.rot - 6, i.rot + 6, i.rot] }
            }
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: reduce ? 0.2 : 1.1, ease: 'easeOut' }}
            className={`absolute font-display font-extrabold leading-none ${i.size} ${i.color} ${OUTLINE}`}
          >
            67
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

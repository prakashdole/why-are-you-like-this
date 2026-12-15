// A tiny button that appears somewhere harmless for a few seconds, then leaves. It does nothing. On purpose.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useChaos } from '../../lib/chaos.jsx';

const rand = (a, b) => a + Math.random() * (b - a);

export default function TinyButton() {
  const { notify, discover, play, route } = useChaos();
  const [pos, setPos] = useState(null);

  useEffect(() => {
    let timer = 0;
    const schedule = () => {
      timer = setTimeout(show, rand(20000, 40000));
    };
    function show() {
      // Stay clear of the navbar (top 90px) and every edge.
      setPos({ x: rand(24, window.innerWidth - 48), y: rand(100, window.innerHeight - 48) });
      timer = setTimeout(() => {
        setPos(null);
        schedule();
      }, 6000);
    }
    schedule();
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {pos && route === 'home' && (
        <motion.button
          key={`${pos.x}-${pos.y}`}
          type="button"
          aria-label="Tiny button"
          onClick={() => {
            setPos(null);
            play('pop');
            notify({
              title: 'You found the tiny button.',
              body: 'It does nothing. Like most meetings.',
              tone: 'meme',
            });
            discover('tinyButton');
          }}
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          style={{ left: pos.x, top: pos.y }}
          className="fixed z-40 size-5 rounded-full border-2 border-ink bg-tomato shadow-toon-sm"
        />
      )}
    </AnimatePresence>
  );
}

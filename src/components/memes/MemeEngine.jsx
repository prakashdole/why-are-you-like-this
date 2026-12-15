// Renders nothing. Fires an occasional ambient meme: one at a time, 20-35 s apart, capped per session.
import { useEffect, useRef } from 'react';
import { useChaos } from '../../lib/chaos.jsx';

const MAX_EVENTS = 12;
const rand = (a, b) => a + Math.random() * (b - a);

export default function MemeEngine() {
  const chaos = useChaos();
  const ref = useRef(chaos);
  useEffect(() => {
    ref.current = chaos;
  });

  useEffect(() => {
    const events = [
      (c) => c.notify({ title: 'Your aura has been reviewed.', body: 'Results inconclusive.', tone: 'meme' }),
      (c) => c.notify({ title: 'Someone somewhere just clicked this button.', body: 'Statistically, it was you.', tone: 'meme' }),
      (c) => {
        c.grin('Task completed successfully.');
        c.notify({ title: 'Success! Of what? He knows.', body: 'Nothing happened. Beautifully.', tone: 'success' });
      },
      (c) => c.react('YOU SCROLLED. MONEY FOLLOWS, MAAA BROTHAAA.', { sub: 'Headquarters ko inform karo.' }),
      (c) => c.react('JALDI THE LATE.', { sub: 'You have been here for a while. Home from work?' }),
      (c) => c.react('ABSOLUTE EZHUTHACHAN.', { sub: 'The comment sections are at war.' }),
      (c) => {
        c.notify({ title: 'In this town everybody parties except this website.', body: 'Huss huss huss.', tone: 'meme', sound: 'huss' });
      },
    ];

    let timer = 0;
    let fired = 0;
    let last = -1;

    function tick() {
      if (fired >= MAX_EVENTS) return;
      const c = ref.current;
      // Never stack two things: wait while a reaction/grin is on screen, the tab is hidden, or a page is open.
      if (document.hidden || c.reaction || c.grinState || c.route !== 'home') {
        timer = setTimeout(tick, 5000);
        return;
      }
      let i = Math.floor(rand(0, events.length));
      if (i === last) i = (i + 1) % events.length;
      last = i;
      fired += 1;
      events[i](c);
      timer = setTimeout(tick, rand(20000, 35000));
    }

    timer = setTimeout(tick, rand(14000, 22000));
    return () => clearTimeout(timer);
  }, []);

  return null;
}

// STUB (owner: agent "meme-universe"). Replace this file entirely. Renders useChaos().grinState.
import { AnimatePresence, motion } from 'framer-motion';
import { useChaos } from '../../lib/chaos.jsx';

export default function GrinLayer() {
  const { grinState, dismissGrin } = useChaos();
  return (
    <AnimatePresence>
      {grinState && (
        <motion.button
          key={grinState.id}
          type="button"
          onClick={dismissGrin}
          initial={{ x: -200 }}
          animate={{ x: 0 }}
          exit={{ x: -200 }}
          className="fixed left-0 top-1/2 z-[80] rounded-r-blob border-3 border-l-0 border-ink bg-lemon px-5 py-4 font-display font-extrabold shadow-toon-lg"
        >
          {grinState.text}
        </motion.button>
      )}
    </AnimatePresence>
  );
}

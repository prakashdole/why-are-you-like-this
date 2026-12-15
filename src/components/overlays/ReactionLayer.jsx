// STUB (owner: agent "meme-universe"). Replace this file entirely. Renders useChaos().reaction.
import { AnimatePresence, motion } from 'framer-motion';
import { useChaos } from '../../lib/chaos.jsx';

export default function ReactionLayer() {
  const { reaction, dismissReaction } = useChaos();
  return (
    <AnimatePresence>
      {reaction && (
        <motion.button
          key={reaction.id}
          type="button"
          onClick={dismissReaction}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed left-1/2 top-24 z-[80] -translate-x-1/2 rounded-blob border-3 border-ink bg-tomato px-6 py-4 font-display text-xl font-extrabold shadow-toon-lg"
        >
          {reaction.text}
        </motion.button>
      )}
    </AnimatePresence>
  );
}

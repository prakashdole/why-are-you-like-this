// "Settings From Hell": every control works. None of them does what its name says.
import { ChevronDown, RotateCcw, Save } from 'lucide-react';
import { useId, useState } from 'react';
import { Btn, Card, Modal, Section, Slider, Toggle } from '../components/ui.jsx';
import { useChaos } from '../lib/chaos.jsx';
import { DEFAULT_BRAINROT, DEFAULT_SETTINGS, LANGS, SECTIONS } from '../lib/config.js';

const Caption = ({ children }) => <p className="mt-2 text-sm leading-snug text-ink-soft">{children}</p>;

const fromEvent = (e) => Number(e.currentTarget.value);

export default function SettingsFromHell() {
  const { settings, setSetting, brainrot, setBrainrot, react, notify, grin, discover, play } = useChaos();
  const langId = useId();
  // 0 = closed, 1 = "really save?", 2 = "REALLY sure?"
  const [step, setStep] = useState(0);

  const decline = () => {
    setStep(0);
    notify({ title: 'Cancelled.', body: 'Your settings remain exactly as they were. Same as before.', tone: 'warn' });
  };
  const confirmFirst = () => setStep(2);
  const confirmSecond = () => {
    setStep(0);
    notify({ title: 'Settings saved.', body: 'Nothing will be different.', tone: 'success' });
    grin();
    discover('savedSettings');
  };

  const factoryRegret = () => {
    Object.entries(DEFAULT_SETTINGS).forEach(([k, v]) => setSetting(k, v));
    notify({ title: 'Factory regret restored.', body: 'Corners, font size and one dark element are back to normal.', tone: 'info' });
  };
  const restoreBrainrot = () => {
    Object.entries(DEFAULT_BRAINROT).forEach(([k, v]) => setBrainrot(k, v));
    notify({ title: 'Brainrot restored.', body: 'The titles are tilted again. Welcome home.', tone: 'info' });
  };

  const toggleDark = (on) => {
    setSetting('darkOne', on);
    if (on) {
      notify({ title: 'Dark mode applied to 1 (one) element.', body: 'Check the top bar.', tone: 'meme' });
      react('BRO TURNED ON DARK MODE FOR ONE ELEMENT. VISIONARY.');
    }
  };

  const changeLang = (e) => {
    setSetting('lang', e.target.value);
    play('pop');
    react('BRO CHANGED THE LANGUAGE. ONLY THE BUTTONS NOTICED.');
  };

  const senseText = (n) => `BRO SET COMMON SENSE TO ${n}%. ${n >= 60 ? 'RECKLESS.' : n === 0 ? 'BACK TO NORMAL.' : 'DANGEROUS.'}`;

  return (
    <Section
      id={SECTIONS.settings}
      tone="paper2"
      kicker="we hid the good settings behind the bad ones"
      title="Settings From Hell"
      note="Every slider works perfectly. Not on the thing you expect."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <Card tone="paper" shadow="lg" className="p-6 sm:p-8">
          <h3 className="font-display text-2xl font-extrabold tracking-tight">Display &amp; Sound</h3>
          <div className="mt-6 space-y-8">
            <div>
              <Slider
                label="Brightness"
                value={settings.brightness}
                onChange={(v) => setSetting('brightness', v)}
                onCommit={() => react('BRO CHANGED THE CORNERS. NOBODY WAS HURT.')}
                fill="var(--color-lemon)"
              />
              <Caption>Adjusts the border radius. Obviously.</Caption>
            </div>

            <div>
              <Slider
                label="Volume"
                value={settings.volume}
                min={0}
                max={11}
                onChange={(v) => setSetting('volume', v)}
                onCommit={() => react('BRO JUST CHANGED THE FONT SIZE. HISTORIC MOMENT.')}
                fill="var(--color-tomato)"
              />
              <Caption>This one goes to 11. It changes the font size of the whole site.</Caption>
            </div>

            <div>
              <Toggle checked={settings.darkOne} onChange={toggleDark} label="Dark Mode" />
              <Caption>Applies dark mode to exactly one element. Check the top bar.</Caption>
            </div>

            <div>
              <label htmlFor={langId} className="mb-2 block font-bold">
                Language
              </label>
              <div className="relative">
                <select
                  id={langId}
                  value={settings.lang}
                  onChange={changeLang}
                  className="w-full appearance-none rounded-blob-sm border-3 border-ink bg-paper px-4 py-3 pr-12 text-base font-bold text-ink shadow-toon-sm"
                >
                  {Object.entries(LANGS).map(([key, lang]) => (
                    <option key={key} value={key}>
                      {lang.name}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2" strokeWidth={3} />
              </div>
              <Caption>Translates the buttons. Only the buttons.</Caption>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t-3 border-dashed border-ink pt-6">
            <Btn tone="mint" icon={Save} onClick={() => setStep(1)}>
              Save Settings
            </Btn>
            <Btn tone="paper" icon={RotateCcw} onClick={factoryRegret}>
              Reset to factory regret
            </Btn>
          </div>
        </Card>

        <Card tone="lilac" shadow="lg" className="p-6 sm:p-8">
          <h3 className="font-display text-2xl font-extrabold tracking-tight">Brainrot Settings</h3>
          <p className="mt-1 text-sm text-ink-soft">These work. They just change unrelated things.</p>
          <div className="mt-6 space-y-8">
            <div>
              <Slider
                label="Productivity"
                value={brainrot.productivity}
                onChange={(v) => setBrainrot('productivity', v)}
                onCommit={(e) =>
                  react(fromEvent(e) === 0 ? 'BRO SET PRODUCTIVITY TO 0%. JALDI THE LATE.' : `BRO SET PRODUCTIVITY TO ${fromEvent(e)}%. HEADQUARTERS NOTIFIED.`)
                }
                display={`${brainrot.productivity}%`}
                fill="var(--color-mint)"
              />
              <Caption>Controls: the speed of the reviews ticker.</Caption>
            </div>

            <div>
              <Slider
                label="Confusion"
                value={brainrot.confusion}
                onChange={(v) => setBrainrot('confusion', v)}
                display={`${brainrot.confusion}%`}
                fill="var(--color-bubble)"
              />
              <Caption>Controls: how tilted every section title is.</Caption>
            </div>

            <div>
              <Slider
                label="Common sense"
                value={brainrot.sense}
                onChange={(v) => setBrainrot('sense', v)}
                onCommit={(e) => react(senseText(fromEvent(e)))}
                display={`${brainrot.sense}%`}
                fill="var(--color-sky)"
              />
              <Caption>Controls: hidden notes of common sense scattered around the site.</Caption>
            </div>

            <div>
              <Slider
                label="Aura"
                value={brainrot.aura}
                onChange={(v) => setBrainrot('aura', v)}
                onCommit={() => react('BRO HAS INFINITE AURA. MONEY FOLLOWS.')}
                display="Infinite"
                fill="var(--color-lemon)"
              />
              <Caption>Controls: the size of the penguin. The readout stays infinite.</Caption>
            </div>

            <div>
              <Slider
                label="Delusion"
                value={brainrot.delusion}
                onChange={(v) => setBrainrot('delusion', v)}
                display={brainrot.delusion === 100 ? 'Maximum' : `${brainrot.delusion}%`}
                fill="var(--color-tomato)"
              />
              <Caption>Controls: the size of the dots in the background.</Caption>
            </div>
          </div>

          <div className="mt-8 border-t-3 border-dashed border-ink pt-6">
            <Btn tone="paper" icon={RotateCcw} onClick={restoreBrainrot}>
              Restore brainrot
            </Btn>
          </div>
        </Card>
      </div>

      <p className="common-sense mt-10 text-center font-hand text-2xl text-ink-soft">
        common sense note: the safest setting is the one you did not touch.
      </p>

      <Modal
        open={step === 1}
        onClose={decline}
        title="Do you really want to save these settings?"
        size="sm"
        footer={
          <>
            <Btn tone="mint" onClick={confirmFirst}>
              Yes
            </Btn>
            <Btn tone="tomato" onClick={decline}>
              No
            </Btn>
          </>
        }
      >
        <p>They are already applied. Saving changes nothing. We just like asking.</p>
      </Modal>

      <Modal
        open={step === 2}
        onClose={decline}
        title="Are you REALLY sure?"
        size="sm"
        tone="lemon"
        footer={
          <>
            <Btn tone="mint" onClick={confirmSecond}>
              Yes
            </Btn>
            <Btn tone="tomato" onClick={decline}>
              No
            </Btn>
          </>
        }
      >
        <p>Last chance to change nothing.</p>
      </Modal>
    </Section>
  );
}

import { Bird, Megaphone, Printer, Send } from 'lucide-react';
import { useId, useState } from 'react';
import { useChaos } from '../lib/chaos.jsx';
import { cx } from '../lib/cx.js';
import { Btn, Card, PageShell, Sticker } from '../components/ui.jsx';

const CHANNELS = [
  {
    icon: Bird,
    name: 'Carrier pigeon',
    status: 'on strike',
    tone: 'bg-sky',
    reply: { title: 'The pigeon has unionised.', body: 'Demands: more bread, fewer emails.' },
  },
  {
    icon: Printer,
    name: 'Fax',
    status: "we don't have one",
    tone: 'bg-lemon',
    reply: { title: 'Beep. Boop. Screeeech.', body: 'That was the fax. It went nowhere. Like this conversation.' },
  },
  {
    icon: Megaphone,
    name: 'Shouting',
    status: 'try louder',
    tone: 'bg-bubble',
    reply: null,
  },
];

const field =
  'mt-2 w-full rounded-blob-sm border-3 border-ink bg-paper px-4 py-3 text-ink shadow-toon-sm outline-none placeholder:text-ink-soft/70 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-grape';

export default function ContactPage() {
  const { notify, react, grin } = useChaos();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const nameId = useId();
  const msgId = useId();

  const submit = (e) => {
    e.preventDefault();
    setName('');
    setMessage('');
    notify({ title: 'Message sent.', body: 'Your request has been forwarded to absolutely nobody.', tone: 'success' });
    grin('He read it. He will not reply.');
  };

  return (
    <PageShell title="Please don't." kicker="contact us (if you must)">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Card className="p-6 sm:p-8">
          <form onSubmit={submit} noValidate>
            <h2 className="font-display text-2xl font-extrabold">Send us a message</h2>
            <p className="mt-1 text-sm text-ink-soft">Don&apos;t type anything real. It goes nowhere, on purpose.</p>
            <label htmlFor={nameId} className="mt-6 block font-bold">
              Your name
            </label>
            <input
              id={nameId}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="A. Nonymous"
              autoComplete="off"
              className={field}
            />
            <label htmlFor={msgId} className="mt-5 block font-bold">
              Your message
            </label>
            <textarea
              id={msgId}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Dear nobody,"
              rows={4}
              className={cx(field, 'resize-y')}
            />
            <Btn type="submit" tone="ink" icon={Send} className="mt-6 w-full sm:w-auto" sound="whoosh">
              Send to absolutely nobody
            </Btn>
          </form>
        </Card>

        <div className="grid content-start gap-5">
          <Card tone="lemon" className="p-6">
            <p className="font-display text-2xl font-extrabold">Office hours</p>
            <p className="mt-1 text-lg">Never, 9 to 5.</p>
            <p className="mt-3 text-sm">Average response time: 6-7 business years.</p>
          </Card>
          {CHANNELS.map(({ icon: Icon, name: channel, status, tone, reply }) => (
            <button
              key={channel}
              type="button"
              onClick={() =>
                reply
                  ? notify({ ...reply, tone: 'info' })
                  : react('BRO IS SHOUTING AT A WEBSITE. RESPECT.', { sub: 'Headquarters ko inform karo.' })
              }
              className={cx(
                'flex items-center gap-4 rounded-blob border-3 border-ink p-5 text-left shadow-toon transition-[translate,box-shadow] hover:-translate-y-1 hover:shadow-toon-md',
                tone,
              )}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full border-3 border-ink bg-paper">
                <Icon className="size-6" strokeWidth={2.4} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-xl font-extrabold">{channel}</span>
                <span className="font-hand text-xl leading-none">{status}</span>
              </span>
            </button>
          ))}
          <Sticker tone="mint" rotate={2} className="justify-self-start">
            We will not get back to you. That is a promise.
          </Sticker>
        </div>
      </div>
    </PageShell>
  );
}

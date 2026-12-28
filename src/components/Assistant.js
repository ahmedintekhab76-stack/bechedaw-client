'use client';
// Floating chat window of Bechedaw Assistant
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, Send, X } from 'lucide-react';
import { api } from '@/lib/api';
import { taka } from '@/lib/utils';
import { Magnetic } from './effects';

const IDEAS = ['Used phone under 30000 in Dhaka', 'How do payments work?', 'Cheap furniture'];

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState('');
  const [chat, setChat] = useState([{ from: 'bot', text: 'Assalamu alaikum! Tell me what you want to buy and your budget.' }]);
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [chat, busy, open]);

  // Other parts of the site can open the chat
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener('open-assistant', show);
    return () => window.removeEventListener('open-assistant', show);
  }, []);

  async function ask(message) {
    if (!message.trim() || busy) return;
    setInput('');
    setBusy(true);
    setChat((old) => [...old, { from: 'me', text: message }]);
    try {
      const data = await api('/ai/chat', { method: 'POST', auth: false, body: { message, history: chat.slice(1) } });
      setChat((old) => [...old, { from: 'bot', text: data.reply, listings: data.listings }]);
    } catch (error) {
      setChat((old) => [...old, { from: 'bot', text: `Sorry, ${error.message}` }]);
    }
    setBusy(false);
  }

  return (
    <div className="fixed right-4 bottom-20 z-50">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-3 flex h-[28rem] max-h-[70vh] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-2xl">
            <p className="bg-primary px-4 py-3 font-display font-bold text-primary-content">Bechedaw Assistant</p>
            <div className="flex-1 space-y-2 overflow-y-auto p-3 text-sm">
              {chat.map((m, i) => (
                <div key={i}>
                  <div className={`chat ${m.from === 'me' ? 'chat-end' : 'chat-start'}`}><div className={`chat-bubble whitespace-pre-wrap ${m.from === 'me' ? 'chat-bubble-primary' : ''}`}>{m.text}</div></div>
                  {m.listings?.map((item) => (
                    <Link key={item._id} href={`/listings/${item._id}`} className="mt-1 flex w-full gap-2 rounded-xl border border-base-300 p-2 hover:bg-base-200">
                      <img src={item.images?.[0]} alt="" className="size-12 rounded-lg object-cover" />
                      <span><b className="line-clamp-1">{item.title}</b>{taka(item.price)} · {item.location}</span>
                    </Link>
                  ))}
                </div>
              ))}
              {busy && <span className="loading loading-dots text-primary" />}
              {chat.length === 1 && IDEAS.map((idea) => (
                <button key={idea} type="button" className="btn btn-xs mr-1" onClick={() => ask(idea)}>{idea}</button>
              ))}
              <div ref={end} />
            </div>
            <form className="join p-2" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Ask me..." aria-label="Message" className="input join-item flex-1" />
              <button className="btn btn-primary join-item" disabled={busy} aria-label="Send"><Send size={16} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex justify-end">
        <Magnetic strength={0.5}>
          <button type="button" onClick={() => setOpen(!open)} className="btn btn-secondary btn-circle btn-lg shadow-xl" aria-label="Shopping assistant">
            {open ? <X /> : <Bot />}
          </button>
        </Magnetic>
      </div>
    </div>
  );
}

'use client';
import toast from 'react-hot-toast';
import { Title } from '@/components/ui';

export default function Contact() {
  function submit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    toast.success('Message received (demo form)');
  }
  return (
    <div className="wrap max-w-xl py-12">
      <Title sub="ahmedintekhab76@gmail.com · +880 1861192101 · Chattogram">Contact us</Title>
      <form onSubmit={submit} className="panel space-y-3">
        <input required minLength={2} placeholder="Your name" aria-label="Name" className="input w-full" />
        <input required type="email" placeholder="Your email" aria-label="Email" className="input w-full" />
        <textarea required minLength={10} rows={5} placeholder="How can we help?" aria-label="Message" className="textarea w-full" />
        <button className="btn btn-primary w-full">Send message</button>
      </form>
    </div>
  );
}

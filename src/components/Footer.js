'use client';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './ui';
import { Magnetic } from './effects';

const SOCIAL = {
  X: 'M18.2 2H21l-6.5 7.4L22 22h-6l-4.7-6.2L5.9 22H3l7-8L2.8 2h6.1l4.3 5.7L18.2 2Zm-1 18h1.6L8 3.8H6.3L17.2 20Z',
  Facebook: 'M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7H17l.6-4h-4.1V9c0-.7.3-1 .5-1Z',
  LinkedIn: 'M4 9h3.5v12H4V9Zm1.7-6a2 2 0 1 1 0 4.1 2 2 0 0 1 0-4ZM10 9h3.3v1.7c.6-1 1.9-2 3.7-2 3 0 4 1.9 4 5V21h-3.5v-6.5c0-1.5-.3-2.8-1.9-2.8s-2.1 1.2-2.1 2.9V21H10V9Z',
};
const HREFS = { X: 'https://x.com', Facebook: 'https://facebook.com', LinkedIn: 'https://linkedin.com' };

export default function Footer() {
  function subscribe(event) {
    event.preventDefault();
    event.currentTarget.reset();
    toast.success('Thanks for subscribing (demo only)');
  }
  return (
    <footer className="mt-20 bg-neutral text-neutral-content">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm opacity-75">A trusted community marketplace for pre-owned goods. Verified sellers, checked listings and secure payment.</p>
          <div className="flex gap-2">
            {Object.entries(SOCIAL).map(([name, d]) => (
              <Magnetic key={name} strength={0.5}>
                <a href={HREFS[name]} target="_blank" rel="noreferrer" aria-label={name} className="btn btn-circle btn-sm btn-ghost border border-neutral-content/30 text-neutral-content hover:text-accent-content hover:bg-accent">
                  <svg viewBox="0 0 24 24" width="15" fill="currentColor"><path d={d} /></svg>
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <h3 className="font-bold text-accent">Quick links</h3>
          {[['/listings', 'Browse Listings'], ['/categories', 'Categories'], ['/about', 'About Us'], ['/contact', 'Contact'], ['/terms', 'Terms']].map(([href, name]) => (
            <Link key={href} href={href} className="link-hover link">{name}</Link>
          ))}
        </div>
        <div className="space-y-2 text-sm">
          <h3 className="font-bold text-accent">Contact</h3>
          <p className="flex gap-2"><MapPin size={16} /> Chattogram, Bangladesh</p>
          <p className="flex gap-2"><Phone size={16} /> +880 1861192101</p>
          <p className="flex gap-2"><Mail size={16} /> ahmedintekhab76@gmail.com</p>
        </div>
        <div className="space-y-3 text-sm">
          <h3 className="font-bold text-accent">Newsletter</h3>
          <p className="opacity-75">Get fresh deals in your inbox.</p>
          <form onSubmit={subscribe} className="join w-full">
            <input type="email" required placeholder="Your email" aria-label="Email" className="input input-sm join-item min-w-0 flex-1 text-base-content" />
            <button className="btn btn-accent btn-sm join-item">Subscribe</button>
          </form>
        </div>
      </div>
      <p className="border-t border-neutral-content/15 py-4 text-center text-xs opacity-60">© {new Date().getFullYear()} Bechedaw.com. All rights reserved.</p>
    </footer>
  );
}

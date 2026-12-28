'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { MapPin, Heart, Eye, Zap } from 'lucide-react';
import { Tilt } from './effects';
import FullImage from './FullImage';
import { taka } from '@/lib/utils';
import { send } from '@/lib/api';
import { authClient } from '@/lib/auth-client';

export default function ListingCard({ item }) {
  const { data: session } = authClient.useSession();
  const dialog = useRef(null);
  const [preview, setPreview] = useState(false);
  function openPreview() {
    setPreview(true);
    setTimeout(() => dialog.current?.showModal());
  }
  return (
    <Tilt className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-box glow-card border border-base-300 bg-base-100 shadow-sm">
        <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
          <img src={item.images?.[0]} alt={item.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <span className="badge badge-neutral absolute top-3 left-3 capitalize">{item.condition}</span>
          <FullImage src={item.images?.[0]} alt={item.title} className="top-12 right-2" />
          <button type="button" onClick={openPreview} className="btn btn-accent btn-sm absolute inset-x-6 bottom-3 rounded-full transition-all md:translate-y-14 md:group-hover:translate-y-0 md:focus-visible:translate-y-0">
            <Zap size={15} /> Quick view
          </button>
          {session && (
            <button type="button" aria-label="Save to wishlist" className="btn btn-circle btn-sm absolute top-2 right-2"
              onClick={() => send(`/users/me/wishlist/${item._id}`, 'POST')}>
              <Heart size={16} />
            </button>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <p className="text-xs font-bold tracking-wide text-secondary uppercase">{item.category}</p>
          <h3 className="line-clamp-1 text-lg font-bold">{item.title}</h3>
          <p className="line-clamp-2 min-h-10 text-sm opacity-70">{item.description}</p>
          <p className="flex items-center justify-between text-sm opacity-70">
            <span className="flex items-center gap-1"><MapPin size={14} />{item.location}</span>
            <span className="flex items-center gap-1"><Eye size={14} />{item.views}</span>
          </p>
          <div className="mt-auto flex items-center justify-between pt-2">
            <span className="price-tag">{taka(item.price)}</span>
            <Link href={`/listings/${item._id}`} className="btn btn-primary btn-sm">View Details</Link>
          </div>
        </div>
      </article>
      {preview && (
        <dialog ref={dialog} className="modal" onClose={() => setPreview(false)}>
          <div className="modal-box max-w-2xl">
            <img src={item.images?.[0]} alt={item.title} className="aspect-video w-full rounded-box object-cover" />
            <h3 className="mt-4 text-2xl font-extrabold">{item.title}</h3>
            <p className="my-2 opacity-75">{item.description}</p>
            <p className="text-sm opacity-60">{item.category} · {item.condition} · {item.location}</p>
            <div className="modal-action items-center justify-between">
              <span className="price-tag text-xl">{taka(item.price)}</span>
              <span className="flex gap-2">
                <button type="button" className="btn" onClick={() => dialog.current.close()}>Close</button>
                <Link href={`/listings/${item._id}`} className="btn btn-primary">Full details</Link>
              </span>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop"><button>close</button></form>
        </dialog>
      )}
    </Tilt>
  );
}

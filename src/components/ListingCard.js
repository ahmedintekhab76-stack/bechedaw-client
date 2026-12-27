'use client';
import Link from 'next/link';
import { MapPin, Heart, Eye } from 'lucide-react';
import { Tilt } from './effects';
import { taka } from '@/lib/utils';
import { send } from '@/lib/api';
import { authClient } from '@/lib/auth-client';

export default function ListingCard({ item }) {
  const { data: session } = authClient.useSession();
  return (
    <Tilt className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-xl">
        <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
          <img src={item.images?.[0]} alt={item.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <span className="badge badge-neutral absolute top-3 left-3 capitalize">{item.condition}</span>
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
    </Tilt>
  );
}

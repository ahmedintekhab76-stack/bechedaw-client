'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { Heart, MapPin, ShieldCheck, Star } from 'lucide-react';
import { useApi, send } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import { date, taka } from '@/lib/utils';
import { Badge, Load } from '@/components/ui';
import { Magnetic, Tilt } from '@/components/effects';
import FullImage from '@/components/FullImage';

export default function ListingDetails() {
  const { id } = useParams();
  const { data: session, isPending } = authClient.useSession();
  const state = useApi(isPending ? null : `/listings/${id}`);
  const [shown, setShown] = useState(0);
  if (isPending) return <Load state={{ loading: true }} />;

  return (
    <div className="wrap py-10">
      <Load state={state} empty={{ title: 'Listing not found' }}>
        {(item) => {
          const user = session?.user;
          const mine = user?.id === item.sellerId;
          return (
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <div className="relative">
                  <Tilt><img src={item.images[shown] || item.images[0]} alt={item.title} className="aspect-[4/3] w-full rounded-box border border-base-300 object-cover" /></Tilt>
                  <FullImage src={item.images[shown] || item.images[0]} alt={item.title} />
                </div>
                <div className="mt-3 flex gap-2">
                  {item.images.map((src, i) => (
                    <button key={src} type="button" onClick={() => setShown(i)} className={`size-16 overflow-hidden rounded-xl border-2 ${i === shown ? 'border-primary' : 'border-transparent'}`}>
                      <img src={src} alt={`Photo ${i + 1}`} className="size-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-2"><span className="badge badge-neutral capitalize">{item.condition}</span><span className="badge">{item.category}</span>{item.status !== 'active' && <Badge value={item.status} />}</div>
                <h1 className="text-3xl font-extrabold">{item.title}</h1>
                <p className="price-tag text-2xl">{taka(item.price)}</p>
                <p className="flex items-center gap-1 opacity-70"><MapPin size={16} />{item.location} · Posted {date(item.createdAt)} · {item.views} views</p>
                <p className="whitespace-pre-line">{item.description}</p>
                <div className="flex flex-wrap gap-3">
                  {item.status === 'active' && !mine && user?.role !== 'admin' && (
                    <Magnetic><Link href={user ? `/checkout/${item._id}` : `/login?next=/checkout/${item._id}`} className="btn btn-primary btn-lg rounded-full">Buy Now</Link></Magnetic>
                  )}
                  {user && !mine && <button type="button" className="btn btn-lg rounded-full" onClick={() => send(`/users/me/wishlist/${item._id}`, 'POST')}><Heart size={18} /> Save</button>}
                </div>
                <div className="panel flex items-center gap-4">
                  <span className="grid size-12 place-items-center overflow-hidden rounded-full bg-primary text-primary-content">
                    {item.seller?.image ? <img src={item.seller.image} alt="" /> : item.seller?.name?.[0]}
                  </span>
                  <div>
                    <p className="flex items-center gap-1 font-bold">{item.seller?.businessName || item.seller?.name}<ShieldCheck size={16} className="text-success" /></p>
                    <p className="flex items-center gap-1 text-sm"><Star size={14} className="text-accent" fill="currentColor" />{item.rating.average.toFixed(1)} ({item.rating.count} reviews)</p>
                  </div>
                </div>
                {item.reviews.map((r) => (
                  <div key={r._id} className="border-l-4 border-accent pl-3 text-sm"><b>{r.reviewerName}</b> · {r.rating}/5<p>{r.comment}</p></div>
                ))}
              </div>
            </div>
          );
        }}
      </Load>
    </div>
  );
}

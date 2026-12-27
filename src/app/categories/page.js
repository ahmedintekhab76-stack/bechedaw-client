'use client';
import Link from 'next/link';
import { useApi } from '@/lib/api';
import { Load, Title } from '@/components/ui';
import { Tilt } from '@/components/effects';

export default function Categories() {
  const state = useApi('/categories', { auth: false });
  return (
    <div className="wrap py-10">
      <Title sub="Pick a category to see its listings">Categories</Title>
      <Load state={state} empty={{ title: 'No categories yet' }}>
        {(items) => (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((c) => (
              <Tilt key={c._id} className="h-full">
                <Link href={`/listings?category=${c._id}`} className="panel flex h-full items-center gap-4 hover:border-primary">
                  <img src={c.image} alt={c.name} className="size-24 rounded-xl object-cover" />
                  <div><h2 className="text-xl font-bold">{c.name}</h2><p className="text-sm opacity-70">{c.description}</p><p className="mt-1 text-sm font-bold text-secondary">{c.count} items</p></div>
                </Link>
              </Tilt>
            ))}
          </div>
        )}
      </Load>
    </div>
  );
}

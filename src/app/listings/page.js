'use client';
// Search, filter, sort and pagination are all done by the backend
import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useApi } from '@/lib/api';
import { CardSkeletons, Empty, ErrorBox, Title } from '@/components/ui';
import ListingCard from '@/components/ListingCard';

function Browse() {
  const router = useRouter();
  const params = useSearchParams();
  const query = params.toString();
  const list = useApi(`/listings?${query}`, { auth: false });
  const categories = useApi('/categories', { auth: false });
  const page = Number(params.get('page') || 1);

  function apply(event) {
    event.preventDefault();
    const values = [...new FormData(event.currentTarget)].filter(([, value]) => value);
    router.push(`/listings?${new URLSearchParams(values)}`);
  }
  function goTo(number) {
    const next = new URLSearchParams(query);
    next.set('page', number);
    router.push(`/listings?${next}`);
  }
  const value = (name) => params.get(name) || '';

  return (
    <div className="wrap py-10">
      <Title sub={list.data ? `${list.data.total} items found` : 'Searching...'}>Browse listings</Title>
      <div className="mb-4 flex flex-wrap gap-2">
        {[{ _id: '', name: 'All' }, ...(categories.data || [])].map((c) => (
          <button key={c._id} type="button" onClick={() => router.push(c._id ? `/listings?category=${c._id}` : '/listings')}
            className={`btn btn-sm rounded-full ${value('category') === c._id ? 'btn-primary' : ''}`}>{c.name}</button>
        ))}
      </div>
      <form key={`${query}-${categories.data?.length}`} onSubmit={apply} className="panel mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input name="q" defaultValue={value('q')} placeholder="Search title or description" aria-label="Search" className="input w-full" />
        <select name="category" defaultValue={value('category')} aria-label="Category" className="select w-full">
          <option value="">All categories</option>
          {categories.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select name="condition" defaultValue={value('condition')} aria-label="Condition" className="select w-full">
          <option value="">Any condition</option>
          {['new', 'like-new', 'used', 'refurbished'].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="location" defaultValue={value('location')} placeholder="Location" aria-label="Location" className="input w-full" />
        <input name="min" type="number" min="0" defaultValue={value('min')} placeholder="Min price" aria-label="Minimum price" className="input w-full" />
        <input name="max" type="number" min="0" defaultValue={value('max')} placeholder="Max price" aria-label="Maximum price" className="input w-full" />
        <select name="sort" defaultValue={value('sort') || 'newest'} aria-label="Sort by" className="select w-full">
          <option value="newest">Newest first</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="popular">Most popular</option>
        </select>
        <div className="flex gap-2">
          <button className="btn btn-primary flex-1">Apply</button>
          <button type="button" className="btn" onClick={() => router.push('/listings')}>Reset</button>
        </div>
      </form>

      {list.loading && <CardSkeletons count={8} />}
      {list.error && <ErrorBox message={list.error} />}
      {!list.loading && list.data && !list.data.items.length && <Empty title="No listings match" text="Try changing the filters." />}
      {!list.loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.data?.items.map((item) => <ListingCard key={item._id} item={item} />)}
        </div>
      )}
      {list.data?.pages > 1 && (
        <div className="join mt-10 flex justify-center">
          {Array.from({ length: list.data.pages }, (_, i) => (
            <button key={i} type="button" className={`btn join-item ${page === i + 1 ? 'btn-primary' : ''}`} onClick={() => goTo(i + 1)}>{i + 1}</button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Page() {
  return <Suspense fallback={<CardSkeletons count={8} />}><Browse /></Suspense>;
}

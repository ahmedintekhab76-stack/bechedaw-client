'use client';
import Link from 'next/link';
import { useState } from 'react';
import { send, useApi } from '@/lib/api';
import { taka } from '@/lib/utils';
import { Badge, Confirm, DataTable, Load, Title } from '@/components/ui';
import Pager from '@/components/Pager';

export default function ManageListings() {
  const [filter, setFilter] = useState({ q: '', status: '', sort: 'newest', page: 1 });
  const state = useApi(`/listings/admin?${new URLSearchParams(filter)}`);
  const change = (key, value) => setFilter({ ...filter, page: 1, [key]: value });
  const moderate = (id, action) => send(`/listings/${id}/moderate`, 'PATCH', { action }, state.reload);

  const columns = [
    ['Title', (i) => <Link href={`/listings/${i._id}`} className="link link-primary">{i.title}</Link>],
    ['Category', (i) => i.category],
    ['Price', (i) => taka(i.price)],
    ['Status', (i) => <Badge value={i.status} />],
    ['Action', (i) => (
      <div className="flex flex-wrap gap-1">
        {i.status === 'pending' && <>
          <button type="button" className="btn btn-sm btn-success" onClick={() => moderate(i._id, 'approve')}>Approve</button>
          <button type="button" className="btn btn-sm btn-warning" onClick={() => moderate(i._id, 'reject')}>Reject</button>
        </>}
        {i.status === 'active' && <button type="button" className="btn btn-sm" onClick={() => moderate(i._id, i.isFeatured ? 'unfeature' : 'feature')}>{i.isFeatured ? 'Unfeature' : 'Feature'}</button>}
        <Confirm className="btn-error btn-outline" label="Remove" message={`Remove "${i.title}"?`} onYes={() => send(`/listings/${i._id}`, 'DELETE', undefined, state.reload)} />
      </div>
    )],
  ];
  return (
    <>
      <Title>Manage listings</Title>
      <div className="mb-3 flex flex-wrap gap-2">
        <input value={filter.q} onChange={(e) => change('q', e.target.value)} placeholder="Search" aria-label="Search" className="input input-sm" />
        <select value={filter.status} onChange={(e) => change('status', e.target.value)} aria-label="Status" className="select select-sm w-40"><option value="">All status</option><option>pending</option><option>active</option><option>rejected</option><option>sold</option></select>
        <select value={filter.sort} onChange={(e) => change('sort', e.target.value)} aria-label="Sort" className="select select-sm w-40"><option value="newest">Newest</option><option value="price-low">Price low</option><option value="price-high">Price high</option><option value="popular">Popular</option></select>
      </div>
      <Load state={state}>{(d) => d.items.length ? <><DataTable columns={columns} rows={d.items} /><Pager page={filter.page} pages={d.pages} onChange={(page) => setFilter({ ...filter, page })} /></> : <p className="panel">No listings found.</p>}</Load>
    </>
  );
}

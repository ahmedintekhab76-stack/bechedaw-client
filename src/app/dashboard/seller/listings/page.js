'use client';
import Link from 'next/link';
import { useState } from 'react';
import { send, useApi } from '@/lib/api';
import { date, taka } from '@/lib/utils';
import { Badge, Confirm, DataTable, Load, Title } from '@/components/ui';
import Pager from '@/components/Pager';

export default function MyListings() {
  const [page, setPage] = useState(1);
  const state = useApi(`/listings/mine?page=${page}`);
  const columns = [
    ['Title', (i) => <Link href={`/listings/${i._id}`} className="link link-primary">{i.title}</Link>],
    ['Price', (i) => taka(i.price)],
    ['Status', (i) => <Badge value={i.status} />],
    ['Views', (i) => i.views],
    ['Created', (i) => date(i.createdAt)],
    ['Action', (i) => (
      <div className="flex gap-1">
        {i.status !== 'sold' && <Link href={`/dashboard/seller/listings/${i._id}/edit`} className="btn btn-sm">Edit</Link>}
        <Confirm className="btn-error btn-outline" label="Delete" message="Delete this listing? Old order history will stay." onYes={() => send(`/listings/${i._id}`, 'DELETE', undefined, state.reload)} />
      </div>
    )],
  ];
  return (
    <>
      <Title action={<Link href="/dashboard/seller/listings/create" className="btn btn-primary">+ New listing</Link>}>My listings</Title>
      <Load state={state}>{(d) => d.items.length ? <><DataTable columns={columns} rows={d.items} /><Pager page={page} pages={d.pages} onChange={setPage} /></> : <p className="panel">You have no listings yet.</p>}</Load>
    </>
  );
}

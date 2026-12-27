'use client';
import Link from 'next/link';
import { send, useApi } from '@/lib/api';
import { taka } from '@/lib/utils';
import { Badge, DataTable, Load, Title } from '@/components/ui';

export default function Wishlist() {
  const state = useApi('/users/me/wishlist');
  return (
    <>
      <Title sub="You get a notification when a saved item drops in price">Wishlist</Title>
      <Load state={state} empty={{ title: 'Your wishlist is empty' }}>
        {(rows) => (
          <DataTable rows={rows} columns={[
            ['Item', (i) => <Link className="link link-primary" href={`/listings/${i._id}`}>{i.title}</Link>],
            ['Price', (i) => <>{taka(i.price)} {i.previousPrice > i.price && <s className="opacity-50">{taka(i.previousPrice)}</s>}</>],
            ['Status', (i) => <Badge value={i.status} />],
            ['Action', (i) => <button type="button" className="btn btn-sm" onClick={() => send(`/users/me/wishlist/${i._id}`, 'POST', {}, state.reload)}>Remove</button>],
          ]} />
        )}
      </Load>
    </>
  );
}

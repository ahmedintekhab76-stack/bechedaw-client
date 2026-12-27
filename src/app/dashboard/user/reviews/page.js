'use client';
import { useApi } from '@/lib/api';
import { date } from '@/lib/utils';
import { DataTable, Load, Title } from '@/components/ui';

export default function MyReviews() {
  const state = useApi('/reviews');
  return (
    <>
      <Title sub="You can review an order after it is delivered">My reviews</Title>
      <Load state={state} empty={{ title: 'No reviews yet' }}>
        {(rows) => <DataTable rows={rows} columns={[['Item', (r) => r.listingTitle], ['Rating', (r) => `${r.rating}/5`], ['Comment', (r) => r.comment], ['Date', (r) => date(r.createdAt)]]} />}
      </Load>
    </>
  );
}

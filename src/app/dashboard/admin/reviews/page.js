'use client';
import { send, useApi } from '@/lib/api';
import { date } from '@/lib/utils';
import { Confirm, DataTable, Load, Title } from '@/components/ui';

export default function ManageReviews() {
  const state = useApi('/reviews');
  return (
    <>
      <Title>Manage reviews</Title>
      <Load state={state} empty={{ title: 'No reviews yet' }}>
        {(rows) => <DataTable rows={rows} columns={[
          ['Buyer', (r) => r.reviewerName], ['Item', (r) => r.listingTitle], ['Rating', (r) => `${r.rating}/5`], ['Comment', (r) => r.comment], ['Date', (r) => date(r.createdAt)],
          ['Action', (r) => <Confirm className="btn-error btn-outline" label="Remove" message="Remove this review?" onYes={() => send(`/reviews/${r._id}`, 'DELETE', undefined, state.reload)} />],
        ]} />}
      </Load>
    </>
  );
}

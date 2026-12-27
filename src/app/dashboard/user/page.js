'use client';
import { useApi } from '@/lib/api';
import { taka } from '@/lib/utils';
import { Badge, Load, Title } from '@/components/ui';
import { Chart, Stats } from '@/components/Charts';
import PaymentHistory from '@/components/PaymentHistory';

export default function UserOverview() {
  const state = useApi('/stats/user');
  return (
    <>
      <Title>Buyer overview</Title>
      <Load state={state}>
        {(s) => (
          <>
            <Stats items={[['Total orders', s.totalOrders], ['Total spent', s.spent, taka], ['Wishlist items', s.wishlistCount], ['Recent reviews', s.recentReviews.length]]} />
            <div className="grid gap-4 xl:grid-cols-2">
              <Chart title="Monthly orders" data={s.trend} x="month" keys={['orders']} />
              <div className="panel"><h2 className="mb-2 font-bold">Recent orders</h2>
                {!s.recentOrders.length && <p className="opacity-60">No orders yet</p>}
                {s.recentOrders.map((o) => <p key={o._id} className="flex justify-between border-b border-base-300 py-2 text-sm"><span>{o.listingTitle}</span><Badge value={o.status} /></p>)}
                <h2 className="mt-4 mb-2 font-bold">Recent reviews</h2>
                {!s.recentReviews.length && <p className="opacity-60">No reviews yet</p>}
                {s.recentReviews.map((r) => <p key={r._id} className="py-1 text-sm">{r.rating}/5 · {r.comment}</p>)}
              </div>
            </div>
          </>
        )}
      </Load>
      <PaymentHistory />
    </>
  );
}

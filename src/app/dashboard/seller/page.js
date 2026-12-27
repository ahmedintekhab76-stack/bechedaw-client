'use client';
import { useApi } from '@/lib/api';
import { taka } from '@/lib/utils';
import { Badge, Load, Title } from '@/components/ui';
import { Chart, Stats } from '@/components/Charts';
import PaymentHistory from '@/components/PaymentHistory';

export default function SellerOverview() {
  const state = useApi('/stats/seller');
  return (
    <>
      <Title>Seller overview</Title>
      <Load state={state}>
        {(s) => (
          <>
            <Stats items={[['Total listings', s.listings.reduce((t, r) => t + r.value, 0)], ['Orders received', s.totalOrders], ['Sales revenue', s.revenue, taka], ['Pending shipments', s.pendingShipments]]} />
            <div className="grid gap-4 xl:grid-cols-2">
              <Chart title="Monthly revenue (BDT)" data={s.trend} type="line" x="month" keys={['revenue']} />
              <Chart title="Monthly orders" data={s.trend} x="month" keys={['orders']} />
              <Chart title="Listing status" data={s.listings} type="pie" />
              <div className="panel"><h2 className="mb-2 font-bold">Recent orders</h2>
                {!s.recentOrders.length && <p className="opacity-60">No orders yet</p>}
                {s.recentOrders.map((o) => <p key={o._id} className="flex justify-between border-b border-base-300 py-2 text-sm"><span>{o.listingTitle}</span><span>{taka(o.amount)} <Badge value={o.status} /></span></p>)}
              </div>
            </div>
          </>
        )}
      </Load>
      <PaymentHistory />
    </>
  );
}

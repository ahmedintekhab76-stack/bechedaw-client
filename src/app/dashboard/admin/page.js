'use client';
import { useApi } from '@/lib/api';
import { taka } from '@/lib/utils';
import { DataTable, Load, Title } from '@/components/ui';
import { Chart, Stats } from '@/components/Charts';

export default function AdminOverview() {
  const state = useApi('/stats/admin');
  const sum = (rows) => rows.reduce((t, r) => t + r.value, 0);
  const find = (rows, name) => rows.find((r) => r.name === name)?.value || 0;
  return (
    <>
      <Title>Platform analytics</Title>
      <Load state={state}>
        {(s) => (
          <div className="space-y-4">
            <Stats items={[['Total users', s.totalUsers], ['Sellers', sum(s.sellers)], ['Listings', sum(s.listings)], ['Orders', s.totalOrders], ['Revenue', s.revenue, taka], ['Active listings', find(s.listings, 'active')], ['Pending listings', find(s.listings, 'pending')], ['Pending applications', find(s.applications, 'pending')]]} />
            <div className="grid gap-4 xl:grid-cols-2">
              <Chart title="Monthly revenue (BDT)" data={s.trend} type="line" x="month" keys={['revenue']} />
              <Chart title="Monthly orders" data={s.trend} x="month" keys={['orders']} />
              <Chart title="Monthly listings" data={s.listingTrend} x="month" keys={['listings']} />
              <Chart title="Listing status" data={s.listings} type="pie" />
              <Chart title="Popular categories" data={s.categories} />
              <Chart title="Seller applications" data={s.applicationTrend} x="month" keys={['applied', 'approved']} />
            </div>
            <h2 className="font-bold">Top sellers</h2>
            <DataTable rows={s.topSellers.map((r, i) => ({ ...r, _id: i }))} columns={[['Seller', (r) => r.name], ['Listings', (r) => r.listings], ['Orders', (r) => r.orders], ['Revenue', (r) => taka(r.revenue)]]} />
          </div>
        )}
      </Load>
    </>
  );
}

'use client';
import { useApi } from '@/lib/api';
import { date, taka } from '@/lib/utils';
import { Badge, DataTable, Load, Title } from '@/components/ui';

export default function Transactions() {
  const state = useApi('/payments');
  const revenue = state.data?.filter((p) => p.status === 'paid').reduce((t, p) => t + p.amount, 0);
  return (
    <>
      <Title sub={state.data ? `Paid total in the latest 100 records: ${taka(revenue)}` : ''}>Transactions</Title>
      <Load state={state} empty={{ title: 'No transactions yet' }}>
        {(rows) => <DataTable rows={rows} columns={[
          ['Transaction', (p) => p.transactionId], ['Order', (p) => `#${p.orderId.slice(-6)}`], ['Buyer', (p) => p.buyer], ['Seller', (p) => p.seller],
          ['Amount', (p) => taka(p.amount)], ['Method', (p) => p.method], ['Status', (p) => <Badge value={p.status} />], ['Date', (p) => date(p.createdAt)],
        ]} />}
      </Load>
    </>
  );
}

'use client';
import { useApi } from '@/lib/api';
import { date, taka } from '@/lib/utils';
import { Badge, DataTable } from './ui';

export default function PaymentHistory() {
  const { data } = useApi('/payments');
  if (!data?.length) return null;
  return (
    <div className="mt-6">
      <h2 className="mb-3 font-bold">Payment history</h2>
      <DataTable rows={data} columns={[['Transaction', (p) => p.transactionId], ['Amount', (p) => taka(p.amount)], ['Status', (p) => <Badge value={p.status} />], ['Date', (p) => date(p.createdAt)]]} />
    </div>
  );
}

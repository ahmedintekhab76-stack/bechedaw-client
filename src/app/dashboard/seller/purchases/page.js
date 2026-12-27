import { OrderList } from '@/components/Orders';
export default function Page() {
  return <OrderList view="buying" title="My purchases" detailBase="/dashboard/seller/purchases" />;
}

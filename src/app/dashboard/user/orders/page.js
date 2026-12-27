import { OrderList } from '@/components/Orders';
export default function Page() {
  return <OrderList view="buying" title="My orders" detailBase="/dashboard/user/orders" />;
}

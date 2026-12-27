'use client';
// Order list and order details, shared by buyer, seller and admin
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { Download } from 'lucide-react';
import { useApi, send } from '@/lib/api';
import { date, taka } from '@/lib/utils';
import { receipt } from '@/lib/receipt';
import { Badge, Confirm, DataTable, Load, Title } from './ui';
import ReviewForm from './ReviewForm';

export function OrderActions({ order, view, reload }) {
  const act = (action) => send(`/orders/${order._id}`, 'PATCH', { action }, reload);
  const selling = view === 'selling';
  return (
    <div className="flex flex-wrap gap-1">
      {selling && order.status === 'confirmed' && <button type="button" className="btn btn-sm btn-primary" onClick={() => act('ship')}>Mark Shipped</button>}
      {view !== 'all' && order.status === 'shipped' && <button type="button" className="btn btn-sm btn-success" onClick={() => act('deliver')}>Mark as Delivered</button>}
      {view === 'buying' && (order.status === 'pending' || (order.status === 'confirmed' && !order.refundRequested)) && (
        <Confirm className="btn-outline btn-error" label={order.status === 'pending' ? 'Cancel' : 'Request refund'} message="Do you want to cancel this order?" onYes={() => act('cancel')} />
      )}
      {view === 'buying' && order.status === 'pending' && <button type="button" className="btn btn-sm btn-accent" onClick={() => send('/payments/checkout', 'POST', { orderId: order._id }, ({ url }) => { window.location.href = url; })}>Pay now</button>}
      {view === 'all' && order.paymentStatus === 'paid' && (
        <Confirm className="btn-warning" label="Refund" message={`Refund ${taka(order.amount)} to the buyer?`} onYes={() => send(`/orders/${order._id}/refund`, 'POST', {}, reload)} />
      )}
      {order.refundRequested && <span className="badge badge-warning">Refund requested</span>}
    </div>
  );
}

export function OrderList({ view, title, detailBase }) {
  const [query, setQuery] = useState('');
  const state = useApi(`/orders?view=${view}${query}`);

  function filter(event) {
    event.preventDefault();
    const values = [...new FormData(event.currentTarget)].filter(([, v]) => v);
    setQuery(values.length ? `&${new URLSearchParams(values)}` : '');
  }

  const columns = [
    ['Order', (o) => detailBase ? <Link className="link link-primary" href={`${detailBase}/${o._id}`}>#{o._id.slice(-6)}</Link> : <span title={o._id}>#{o._id.slice(-6)}</span>],
    ['Item', (o) => o.listingTitle],
    ...(view !== 'buying' ? [['Buyer', (o) => <><p>{o.buyer?.name}</p><p className="text-xs opacity-60">{o.buyer?.phone || o.buyer?.email}</p><p className="text-xs opacity-60">{o.shippingAddress}</p></>]] : []),
    ['Amount', (o) => taka(o.amount)],
    ['Payment', (o) => <Badge value={o.paymentStatus} />],
    ['Status', (o) => <Badge value={o.status} />],
    ['Date', (o) => date(o.createdAt)],
    ['Action', (o) => <OrderActions order={o} view={view} reload={state.reload} />],
  ];

  return (
    <>
      <Title>{title}</Title>
      {view === 'all' && (
        <form onSubmit={filter} className="mb-4 flex flex-wrap gap-2">
          <input name="q" placeholder="Order ID or user" aria-label="Search" className="input input-sm" />
          <select name="status" aria-label="Status" className="select select-sm w-40"><option value="">Any status</option>{['pending', 'confirmed', 'shipped', 'delivered', 'cancelled', 'refunded'].map((s) => <option key={s}>{s}</option>)}</select>
          <select name="paymentStatus" aria-label="Payment" className="select select-sm w-40"><option value="">Any payment</option>{['unpaid', 'paid', 'refunded'].map((s) => <option key={s}>{s}</option>)}</select>
          <input name="from" type="date" aria-label="From date" className="input input-sm" />
          <input name="to" type="date" aria-label="To date" className="input input-sm" />
          <button className="btn btn-sm btn-primary">Filter</button>
        </form>
      )}
      <Load state={state} empty={{ title: 'No orders found' }}>{(rows) => <DataTable columns={columns} rows={rows} />}</Load>
    </>
  );
}

const STEPS = ['pending', 'confirmed', 'shipped', 'delivered'];

export function OrderDetails() {
  const { id } = useParams();
  const state = useApi(`/orders/${id}`);
  return (
    <Load state={state}>
      {(order) => (
        <div className="max-w-3xl space-y-4">
          <Title sub={`Order ${order._id}`}>{order.listingTitle}</Title>
          {STEPS.includes(order.status)
            ? <ul className="steps w-full">{STEPS.map((s, i) => <li key={s} className={`step text-xs capitalize ${i <= STEPS.indexOf(order.status) ? 'step-primary' : ''}`}>{s}</li>)}</ul>
            : <div className="alert alert-warning capitalize">This order is {order.status}</div>}
          <div className="panel grid gap-4 sm:grid-cols-2">
            <img src={order.listingImage} alt={order.listingTitle} className="rounded-xl" />
            <div className="space-y-2">
              <p className="price-tag text-xl">{taka(order.amount)}</p>
              <p>Payment: <Badge value={order.paymentStatus} /></p>
              <p>Status: <Badge value={order.status} /></p>
              <p>Seller: <b>{order.seller?.businessName || order.seller?.name}</b><br />{order.seller?.phone || order.seller?.email}</p>
              <p>Ship to: {order.shippingAddress}</p>
              <p className="text-sm opacity-60">Ordered on {date(order.createdAt)}</p>
              {order.payment && <p className="text-sm opacity-60">Transaction: {order.payment.transactionId}</p>}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <OrderActions order={order} view="buying" reload={state.reload} />
            {order.paymentStatus === 'paid' && <button type="button" className="btn btn-sm" onClick={() => receipt(order)}><Download size={15} /> Download receipt</button>}
          </div>
          {order.status === 'delivered' && !order.review && <ReviewForm orderId={order._id} done={state.reload} />}
          {order.review && <div className="panel"><b>Your review: {order.review.rating}/5</b><p>{order.review.comment}</p></div>}
        </div>
      )}
    </Load>
  );
}

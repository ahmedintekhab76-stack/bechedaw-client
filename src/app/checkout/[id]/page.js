'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';
import { api, useApi } from '@/lib/api';
import { taka } from '@/lib/utils';
import { Load, Title } from '@/components/ui';

export default function Checkout() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const state = useApi(session ? `/listings/${id}` : null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isPending && !session) router.replace(`/login?next=/checkout/${id}`);
    if (session?.user.role === 'admin') router.replace('/unauthorized');
  }, [isPending, session, id, router]);

  async function pay(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    try {
      const shippingAddress = `${form.get('name')}, ${form.get('phone')}, ${form.get('address')}`;
      const { orderId } = await api('/orders', { method: 'POST', body: { listingId: id, shippingAddress } });
      const { url } = await api('/payments/checkout', { method: 'POST', body: { orderId } });
      window.location.href = url; // go to the Stripe payment page
    } catch (error) {
      toast.error(error.message);
      setBusy(false);
    }
  }

  if (!session) return <Load state={{ loading: true }} />;
  return (
    <div className="wrap max-w-3xl py-10">
      <Title sub="Confirm your shipping details, then pay">Checkout</Title>
      <Load state={state}>
        {(item) => (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="panel">
              <img src={item.images[0]} alt={item.title} className="rounded-xl" />
              <h2 className="mt-3 text-xl font-bold">{item.title}</h2>
              <p className="price-tag mt-2 text-xl">{taka(item.price)}</p>
            </div>
            <form onSubmit={pay} className="panel space-y-3">
              <input name="name" required defaultValue={session.user.name} placeholder="Receiver name" aria-label="Receiver name" className="input w-full" />
              <input name="phone" required pattern="01[0-9]{9}" title="11 digit number starting with 01" placeholder="Phone (01XXXXXXXXX)" aria-label="Phone" className="input w-full" />
              <textarea name="address" required minLength={8} rows={3} placeholder="Full address" aria-label="Address" className="textarea w-full" />
              <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : `Pay ${taka(item.price)}`}</button>
              <p className="text-xs opacity-60">Test card: 4242 4242 4242 4242, any future date and any CVC.</p>
            </form>
          </div>
        )}
      </Load>
    </div>
  );
}

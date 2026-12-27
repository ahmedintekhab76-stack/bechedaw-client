'use client';
import { useApi } from '@/lib/api';
import { taka } from '@/lib/utils';
import { Badge, Load } from './ui';

// Popup with one user's orders, listings and sales
export default function UserDetails({ id, close }) {
  const state = useApi(`/users/${id}`);
  const list = (title, rows, label) => (
    <div>
      <h4 className="mt-3 font-bold">{title} ({rows.length})</h4>
      {rows.map((r) => <p key={r._id} className="flex justify-between gap-2 border-b border-base-300 py-1 text-sm"><span>{label(r)}</span><Badge value={r.status} /></p>)}
    </div>
  );
  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <Load state={state}>
          {({ user, orders, listings, sales }) => (
            <>
              <h3 className="text-xl font-bold">{user.name}</h3>
              <p className="text-sm">{user.email} · {user.phone || 'no phone'} · {user.address || 'no address'}</p>
              {list('Orders', orders, (o) => `${o.listingTitle} · ${taka(o.amount)}`)}
              {user.role === 'seller' && list('Listings', listings, (l) => `${l.title} · ${taka(l.price)}`)}
              {user.role === 'seller' && list('Sales', sales, (o) => `${o.listingTitle} · ${taka(o.amount)}`)}
            </>
          )}
        </Load>
        <div className="modal-action"><button type="button" className="btn" onClick={close}>Close</button></div>
      </div>
    </dialog>
  );
}

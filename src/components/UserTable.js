'use client';
import { useState } from 'react';
import { send, useApi } from '@/lib/api';
import { Badge, Confirm, DataTable, Load } from './ui';
import UserDetails from './UserDetails';
import Pager from './Pager';

export default function UserTable({ role }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(null);
  const state = useApi(`/users?role=${role}&q=${encodeURIComponent(q)}&sellerStatus=${status}&page=${page}`);

  const act = (user, action, label) => (
    <Confirm className={action === 'ban' || action === 'suspend' ? 'btn-error btn-outline' : ''} label={label} message={`${label} ${user.name}?`} onYes={() => send(`/users/${user._id}`, 'PATCH', { action }, state.reload)} />
  );
  const columns = [
    ['Name', (u) => <><p className="font-bold">{u.name}</p><p className="text-xs opacity-60">{u.email}</p></>],
    ...(role === 'seller' ? [['Business', (u) => u.businessName || '-'], ['Seller status', (u) => <Badge value={u.sellerStatus} />]] : []),
    ['Account', (u) => (u.isBanned ? <Badge value="rejected" /> : <Badge value="active" />)],
    ['Action', (u) => (
      <div className="flex flex-wrap gap-1">
        <button type="button" className="btn btn-sm" onClick={() => setOpen(u._id)}>View</button>
        {u.isBanned ? act(u, 'unban', 'Unban') : act(u, 'ban', 'Ban')}
        {role === 'user' && act(u, 'promote', 'Promote to seller')}
        {role === 'seller' && u.sellerStatus === 'approved' && act(u, 'suspend', 'Suspend')}
        {role === 'seller' && u.sellerStatus === 'rejected' && act(u, 'reinstate', 'Reinstate')}
      </div>
    )],
  ];

  return (
    <>
      <div className="mb-3 flex flex-wrap gap-2">
        <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search name or email" aria-label="Search" className="input input-sm" />
        {role === 'seller' && (
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Seller status" className="select select-sm w-44">
            <option value="">All seller status</option><option>pending</option><option>approved</option><option>rejected</option>
          </select>
        )}
      </div>
      <Load state={state}>{(d) => d.items.length ? <><DataTable columns={columns} rows={d.items} /><Pager page={page} pages={d.pages} onChange={setPage} /></> : <p className="panel">No accounts found.</p>}</Load>
      {open && <UserDetails id={open} close={() => setOpen(null)} />}
    </>
  );
}

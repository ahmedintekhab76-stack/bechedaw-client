'use client';
// Small building blocks reused on many pages
import Link from 'next/link';
import { useRef, useState } from 'react';
import { PackageOpen, TriangleAlert } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-xl font-extrabold">
      <span className="grid size-9 -rotate-6 place-items-center rounded-xl bg-primary text-primary-content">ব</span>
      <span>Bechedaw<span className="text-secondary">.com</span></span>
    </Link>
  );
}

export const Spinner = () => (
  <div className="grid min-h-60 place-items-center"><span className="loading loading-dots loading-lg text-primary" /></div>
);

export const CardSkeletons = ({ count = 4 }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {Array.from({ length: count }, (_, i) => <div key={i} className="skeleton h-96 rounded-box" />)}
  </div>
);

export function Empty({ title = 'Nothing here yet', text = '', children }) {
  return (
    <div className="panel grid place-items-center gap-2 py-12 text-center">
      <PackageOpen className="text-primary" size={40} />
      <h3 className="text-lg font-bold">{title}</h3>
      {text && <p className="opacity-70">{text}</p>}
      {children}
    </div>
  );
}

export function ErrorBox({ message }) {
  return (
    <div role="alert" className="alert alert-error my-4">
      <TriangleAlert size={20} />
      <span>{message}</span>
      <Link href="/" className="btn btn-sm">Go home</Link>
    </div>
  );
}

// Shows loading, error or empty state, otherwise the content
export function Load({ state, empty, children }) {
  if (state.loading) return <Spinner />;
  if (state.error) return <ErrorBox message={state.error} />;
  if (!state.data || (Array.isArray(state.data) && !state.data.length)) return <Empty {...empty} />;
  return children(state.data);
}

export function Title({ children, sub, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{children}</h1>
        {sub && <p className="mt-1 opacity-70">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

const COLORS = {
  active: 'badge-success', approved: 'badge-success', delivered: 'badge-success', paid: 'badge-success',
  pending: 'badge-warning', unpaid: 'badge-warning', confirmed: 'badge-info', shipped: 'badge-info',
  rejected: 'badge-error', cancelled: 'badge-error', failed: 'badge-error', refunded: 'badge-neutral', sold: 'badge-neutral',
};
export const Badge = ({ value }) => <span className={`badge badge-sm capitalize ${COLORS[value] || 'badge-ghost'}`}>{value || '-'}</span>;

// A button that asks "Are you sure?" before doing something important
export function Confirm({ label, message, onYes, className = 'btn-ghost' }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  async function yes() {
    setBusy(true);
    await onYes();
    setBusy(false);
    ref.current?.close();
  }
  return (
    <>
      <button type="button" className={`btn btn-sm ${className}`} onClick={() => ref.current.showModal()}>{label}</button>
      <dialog ref={ref} className="modal">
        <div className="modal-box text-left whitespace-normal">
          <h3 className="text-lg font-bold">Are you sure?</h3>
          <p className="py-3">{message}</p>
          <div className="modal-action">
            <button type="button" className="btn" onClick={() => ref.current.close()}>No</button>
            <button type="button" className="btn btn-primary" disabled={busy} onClick={yes}>{busy ? 'Please wait...' : 'Yes, continue'}</button>
          </div>
        </div>
      </dialog>
    </>
  );
}

// Table on desktop, stacked cards on mobile
export function DataTable({ columns, rows }) {
  return (
    <div className="panel overflow-x-auto p-0">
      <table className="table">
        <thead className="max-md:hidden"><tr>{columns.map(([name]) => <th key={name}>{name}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id} className="hover:bg-base-200 max-md:block max-md:border-b max-md:border-base-300 max-md:py-2">
              {columns.map(([name, show]) => (
                <td key={name} className="max-md:flex max-md:justify-between max-md:gap-4 max-md:py-1">
                  <span className="font-bold md:hidden">{name}</span>
                  <div>{show(row)}</div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

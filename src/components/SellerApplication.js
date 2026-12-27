'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { send, useApi } from '@/lib/api';
import { compressImage } from '@/lib/utils';
import { Badge, Load } from './ui';

export default function SellerApplication() {
  const state = useApi('/sellers/my-application');
  const [doc, setDoc] = useState('');
  const [busy, setBusy] = useState(false);

  async function choose(event) {
    try {
      setDoc(await compressImage(event.target.files[0], 900));
    } catch (error) {
      toast.error(error.message);
    }
  }
  async function submit(event) {
    event.preventDefault();
    if (!doc) return toast.error('Upload your NID or document');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    await send('/sellers/apply', 'POST', { ...data, nidOrDocument: doc }, state.reload);
    setBusy(false);
  }

  return (
    <Load state={state}>
      {({ application }) => (
        <div className="max-w-xl space-y-4">
          {application && <div className="panel">Application status: <Badge value={application.status} />{application.status === 'approved' && <p className="mt-2 text-sm">Please log out and log in again if the seller menu is not visible.</p>}</div>}
          {(!application || application.status === 'rejected' || (application.status === 'pending' && !application.hasDocument)) && (
            <form onSubmit={submit} className="panel space-y-3">
              <input name="businessName" required minLength={3} defaultValue={application?.businessName} placeholder="Business name" aria-label="Business name" className="input w-full" />
              <textarea name="businessDescription" required minLength={15} rows={3} placeholder="What do you sell?" aria-label="Business description" className="textarea w-full" />
              <label className="block text-sm">NID or document photo (only the admin can see it)<input type="file" accept="image/*" onChange={choose} className="file-input mt-1 w-full" /></label>
              <button className="btn btn-primary" disabled={busy}>{busy ? 'Sending...' : 'Submit application'}</button>
            </form>
          )}
        </div>
      )}
    </Load>
  );
}

'use client';
import { useState } from 'react';
import { send, useApi } from '@/lib/api';
import UserTable from '@/components/UserTable';
import { Confirm, Title } from '@/components/ui';

export default function ManageSellers() {
  const applications = useApi('/sellers/applications');
  const [version, setVersion] = useState(0);
  const decide = (id, decision) => send(`/sellers/applications/${id}`, 'PATCH', { decision }, async () => {
    await applications.reload();
    setVersion((v) => v + 1);
  });

  return (
    <>
      <Title>Manage sellers</Title>
      <h2 className="mb-3 font-bold">Pending applications ({applications.data?.length || 0})</h2>
      <div className="mb-8 grid gap-3 md:grid-cols-2">
        {applications.data?.map((a) => (
          <div key={a._id} className="panel">
            <p className="font-bold">{a.businessName}</p>
            <p className="text-sm">{a.user?.name} · {a.user?.email}</p>
            <p className="my-2 text-sm opacity-70">{a.businessDescription}</p>
            {a.nidOrDocument
              ? <details className="text-sm"><summary className="cursor-pointer text-primary">View document</summary><img src={a.nidOrDocument} alt="Seller document" className="mt-2 rounded-xl" /></details>
              : <p className="text-sm text-warning">No document uploaded yet</p>}
            <div className="mt-3 flex gap-2">
              <Confirm className="btn-success" label="Approve" message={`Approve ${a.businessName}?`} onYes={() => decide(a._id, 'approved')} />
              <Confirm className="btn-error btn-outline" label="Reject" message={`Reject ${a.businessName}?`} onYes={() => decide(a._id, 'rejected')} />
            </div>
          </div>
        ))}
      </div>
      <h2 className="mb-3 font-bold">All sellers</h2>
      <UserTable key={version} role="seller" />
    </>
  );
}

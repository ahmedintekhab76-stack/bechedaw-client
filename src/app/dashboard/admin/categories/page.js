'use client';
import { useState } from 'react';
import { send, useApi } from '@/lib/api';
import { Badge, Confirm, DataTable, Load, Title } from '@/components/ui';

export default function ManageCategories() {
  const state = useApi('/categories?all=true');
  const [edit, setEdit] = useState(null);

  function save(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    data.isActive = data.isActive === 'on';
    send(edit ? `/categories/${edit._id}` : '/categories', edit ? 'PUT' : 'POST', data, async () => {
      form.reset();
      setEdit(null);
      await state.reload();
    });
  }

  const columns = [
    ['Image', (c) => <img src={c.image} alt="" className="size-10 rounded-lg object-cover" />],
    ['Name', (c) => c.name],
    ['Active listings', (c) => c.count],
    ['State', (c) => <Badge value={c.isActive ? 'active' : 'rejected'} />],
    ['Action', (c) => (
      <div className="flex gap-1">
        <button type="button" className="btn btn-sm" onClick={() => setEdit(c)}>Edit</button>
        <Confirm className="btn-error btn-outline" label="Delete" message={`Delete ${c.name}?`} onYes={() => send(`/categories/${c._id}`, 'DELETE', undefined, state.reload)} />
      </div>
    )],
  ];
  return (
    <>
      <Title>Manage categories</Title>
      <form key={edit?._id || 'new'} onSubmit={save} className="panel mb-5 grid gap-3 md:grid-cols-2">
        <input name="name" required minLength={2} defaultValue={edit?.name} placeholder="Name" aria-label="Name" className="input w-full" />
        <input name="image" required defaultValue={edit?.image} placeholder="Image link" aria-label="Image link" className="input w-full" />
        <input name="description" defaultValue={edit?.description} placeholder="Description" aria-label="Description" className="input w-full md:col-span-2" />
        <label className="flex items-center gap-2"><input type="checkbox" name="isActive" defaultChecked={edit ? edit.isActive : true} className="toggle toggle-primary" /> Active</label>
        <div className="flex justify-end gap-2">
          {edit && <button type="button" className="btn" onClick={() => setEdit(null)}>Cancel</button>}
          <button className="btn btn-primary">{edit ? 'Update' : 'Add category'}</button>
        </div>
      </form>
      <Load state={state}>{(rows) => <DataTable columns={columns} rows={rows} />}</Load>
    </>
  );
}

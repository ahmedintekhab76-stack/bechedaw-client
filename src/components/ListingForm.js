'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { send, useApi } from '@/lib/api';
import ImagePicker from './ImagePicker';

export default function ListingForm({ item }) {
  const router = useRouter();
  const categories = useApi('/categories', { auth: false });
  const [images, setImages] = useState(item?.images || []);
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!images.length) return toast.error('Add at least one image');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    await send(item ? `/listings/${item._id}` : '/listings', item ? 'PUT' : 'POST', { ...data, price: Number(data.price), images }, () => router.push('/dashboard/seller/listings'));
    setBusy(false);
  }

  if (categories.loading) return <span className="loading loading-dots" />;
  return (
    <form onSubmit={submit} className="panel max-w-2xl space-y-3">
      <input name="title" required minLength={4} maxLength={100} defaultValue={item?.title} placeholder="Title" aria-label="Title" className="input w-full" />
      <textarea name="description" required minLength={20} rows={5} defaultValue={item?.description} placeholder="Description (at least 20 characters)" aria-label="Description" className="textarea w-full" />
      <div className="grid gap-3 sm:grid-cols-2">
        <select name="categoryId" required defaultValue={item?.categoryId || ''} aria-label="Category" className="select w-full">
          <option value="" disabled>Category</option>
          {categories.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select name="condition" required defaultValue={item?.condition || ''} aria-label="Condition" className="select w-full">
          <option value="" disabled>Condition</option>
          {['new', 'like-new', 'used', 'refurbished'].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="price" type="number" required min={100} max={900000} defaultValue={item?.price} placeholder="Price (BDT)" aria-label="Price" className="input w-full" />
        <input name="location" required defaultValue={item?.location} placeholder="Location" aria-label="Location" className="input w-full" />
      </div>
      <ImagePicker images={images} setImages={setImages} />
      <button className="btn btn-primary" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : item ? 'Save changes' : 'Create listing'}</button>
    </form>
  );
}

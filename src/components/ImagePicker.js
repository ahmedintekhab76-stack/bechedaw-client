'use client';
// Upload photos (or paste a link) and preview them
import { useState } from 'react';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';
import { api } from '@/lib/api';
import { compressImage } from '@/lib/utils';

export default function ImagePicker({ images, setImages, max = 5 }) {
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState('');
  const add = (url) => setImages((old) => [...old, url].slice(-max));

  async function upload(event) {
    setBusy(true);
    try {
      for (const file of [...event.target.files].slice(0, max)) {
        const { url } = await api('/uploads', { method: 'POST', body: { image: await compressImage(file) } });
        add(url);
      }
    } catch (error) {
      toast.error(error.message);
    }
    setBusy(false);
    event.target.value = '';
  }
  function addLink() {
    if (!/^https?:\/\/\S+$/.test(link)) return toast.error('Paste a full image link');
    add(link);
    setLink('');
  }

  return (
    <div className="space-y-2">
      <input type="file" accept="image/*" multiple={max > 1} onChange={upload} aria-label="Upload images" className="file-input w-full" />
      <div className="join w-full">
        <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="Or paste an image link" aria-label="Image link" className="input join-item flex-1" />
        <button type="button" className="btn join-item" onClick={addLink}>Add</button>
      </div>
      {busy && <p className="text-sm"><span className="loading loading-spinner loading-xs" /> Uploading...</p>}
      <div className="flex flex-wrap gap-2">
        {images.map((src) => (
          <div key={src} className="relative">
            <img src={src} alt="" className="size-20 rounded-xl object-cover" />
            <button type="button" aria-label="Remove image" className="btn btn-circle btn-xs btn-error absolute -top-2 -right-2" onClick={() => setImages((old) => old.filter((x) => x !== src))}><X size={12} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

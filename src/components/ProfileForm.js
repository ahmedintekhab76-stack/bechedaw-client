'use client';
import { useState } from 'react';
import { send, useApi } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import { Load, Title } from './ui';
import ImagePicker from './ImagePicker';

function Form({ user, reload }) {
  const [images, setImages] = useState(user.image ? [user.image] : []);
  const { refetch } = authClient.useSession();

  function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    send('/users/me', 'PATCH', { ...data, image: images.at(-1) }, async () => { await refetch(); await reload(); });
  }
  const fields = [['name', 'Full name'], ['phone', 'Phone'], ['address', 'Address'], ...(user.role === 'seller' ? [['businessName', 'Business name'], ['businessDescription', 'Business description']] : [])];
  return (
    <form onSubmit={submit} className="panel max-w-xl space-y-3">
      <p className="text-sm opacity-70">{user.email}</p>
      {fields.map(([name, label]) => (
        <label key={name} className="block text-sm font-bold">{label}
          <input name={name} defaultValue={user[name] || ''} required={name === 'name'} className="input mt-1 w-full font-normal" />
        </label>
      ))}
      <ImagePicker images={images} setImages={setImages} max={1} />
      <button className="btn btn-primary">Save profile</button>
    </form>
  );
}

export default function ProfileForm() {
  const state = useApi('/users/me');
  return (
    <>
      <Title>Profile</Title>
      <Load state={state}>{(user) => <Form user={user} reload={state.reload} />}</Load>
    </>
  );
}

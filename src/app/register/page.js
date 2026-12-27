'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';
import { api } from '@/lib/api';
import { compressImage } from '@/lib/utils';

export default function Register() {
  const router = useRouter();
  const [type, setType] = useState('buy');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get('photo');
    const password = form.get('password');
    if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      return toast.error('Password needs 6+ characters with an uppercase and a lowercase letter');
    }
    setBusy(true);
    const link = form.get('imageLink').trim();
    const { error } = await authClient.signUp.email({
      name: form.get('name').trim(),
      email: form.get('email'),
      password,
      image: link || undefined,
      accountType: type,
      businessName: form.get('businessName') || undefined,
    });
    if (error) {
      setBusy(false);
      return toast.error(error.message || 'Registration failed');
    }
    // The photo is uploaded after sign up, because uploading needs a login
    if (file?.size) {
      try {
        const { url } = await api('/uploads', { method: 'POST', body: { image: await compressImage(file, 500) } });
        await api('/users/me', { method: 'PATCH', body: { image: url } });
      } catch (e) {
        toast.error(`Account created, but the photo failed: ${e.message}`);
      }
    }
    toast.success(type === 'sell' ? 'Account created. Waiting for seller approval.' : 'Account created!');
    router.push('/dashboard');
  }

  return (
    <div className="wrap max-w-md py-12">
      <form onSubmit={submit} className="panel space-y-4 p-8">
        <h1 className="text-3xl font-extrabold">Create account</h1>
        <div className="grid grid-cols-2 gap-2">
          {[['buy', 'I want to Buy'], ['sell', 'I want to Sell']].map(([value, label]) => (
            <button key={value} type="button" aria-pressed={type === value} className={`btn ${type === value ? 'btn-primary' : ''}`} onClick={() => setType(value)}>{label}</button>
          ))}
        </div>
        <input name="name" required minLength={2} placeholder="Full name" aria-label="Full name" className="input w-full" />
        <input name="email" type="email" required placeholder="Email" aria-label="Email" className="input w-full" />
        <input name="password" type="password" required minLength={6} placeholder="Password (Abc123)" aria-label="Password" className="input w-full" />
        {type === 'sell' && <input name="businessName" required minLength={3} placeholder="Shop or business name" aria-label="Business name" className="input w-full" />}
        <label className="block text-sm">Profile photo<input name="photo" type="file" accept="image/*" className="file-input mt-1 w-full" /></label>
        <input name="imageLink" type="url" placeholder="Or paste a photo link" aria-label="Photo link" className="input w-full" />
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : 'Register'}</button>
        <p className="text-center text-sm">Have an account? <Link href="/login" className="link link-primary">Login</Link></p>
      </form>
    </div>
  );
}

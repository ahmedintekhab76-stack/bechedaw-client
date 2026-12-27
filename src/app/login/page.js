'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';

export default function Login() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  // Only addresses inside this site are allowed after login
  const next = () => {
    const value = new URLSearchParams(window.location.search).get('next') || '';
    return value.startsWith('/') && !value.startsWith('//') && !value.includes('\\') ? value : '/dashboard';
  };

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const { error } = await authClient.signIn.email({ email: form.get('email'), password: form.get('password') });
    setBusy(false);
    if (error) return toast.error(error.message || 'Invalid email or password');
    toast.success('Welcome back!');
    router.push(next());
  }

  return (
    <div className="wrap max-w-md py-14">
      <form onSubmit={submit} className="panel space-y-4 p-8">
        <h1 className="text-3xl font-extrabold">Login</h1>
        <input name="email" type="email" required placeholder="Email" aria-label="Email" className="input w-full" />
        <input name="password" type="password" required placeholder="Password" aria-label="Password" className="input w-full" />
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : 'Login'}</button>
        {process.env.NEXT_PUBLIC_GOOGLE_LOGIN === 'true' && (
          <button type="button" className="btn w-full" onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: next() })}>Continue with Google</button>
        )}
        <p className="text-center text-sm">New here? <Link href="/register" className="link link-primary">Create an account</Link></p>
      </form>
    </div>
  );
}

'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, Menu, Search, X } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { useApi, api } from '@/lib/api';
import { dashboardPath } from '@/lib/utils';
import { Logo } from './ui';
import { Magnetic } from './effects';
import ThemeSwitch from './ThemeSwitch';

const LINKS = [['/', 'Home'], ['/listings', 'Browse Listings'], ['/categories', 'Categories'], ['/about', 'About Us'], ['/contact', 'Contact']];

function SearchBox({ onDone }) {
  const router = useRouter();
  function search(event) {
    event.preventDefault();
    const q = new FormData(event.currentTarget).get('q');
    router.push(`/listings?q=${encodeURIComponent(q)}`);
    onDone?.();
  }
  return (
    <form onSubmit={search} className="input input-sm w-full rounded-full">
      <Search size={15} />
      <input name="q" type="search" placeholder="Search products" aria-label="Search products" />
    </form>
  );
}

function Notifications() {
  const { data, reload } = useApi('/notifications');
  const unread = data?.filter((n) => !n.isRead).length || 0;
  return (
    <div className="dropdown dropdown-end">
      <button type="button" className="btn btn-ghost btn-circle btn-sm indicator" aria-label="Notifications"
        onClick={async () => { await reload(); if (unread) api('/notifications/read', { method: 'PATCH' }).catch(() => {}); }}>
        <Bell size={18} />
        {unread > 0 && <span className="badge badge-secondary badge-xs indicator-item">{unread}</span>}
      </button>
      <ul tabIndex={0} className="dropdown-content z-50 mt-2 max-h-80 w-72 overflow-y-auto rounded-box border border-base-300 bg-base-100 p-2 text-sm shadow-xl">
        {!data?.length && <li className="p-3">No notifications yet</li>}
        {data?.map((n) => (
          <li key={n._id} className={`rounded-lg p-2 ${n.isRead ? '' : 'bg-base-200 font-bold'}`}>
            {n.link ? <Link href={n.link}>{n.message}</Link> : n.message}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const home = dashboardPath(user);

  async function logout() {
    await authClient.signOut();
    router.push('/');
    router.refresh();
  }

  const links = LINKS.map(([href, name]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} className="relative px-3 py-2 text-sm font-medium whitespace-nowrap">
      {path === href && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-accent/30" />}
      {name}
    </Link>
  ));

  const menu = user && [
    [home, 'Dashboard'],
    ...(user.role === 'seller' ? [['/dashboard/seller/listings', 'My Listings']] : []),
    ...(user.role === 'admin' ? [['/dashboard/admin/orders', 'Orders']] : [[`${home}/${user.role === 'seller' ? 'purchases' : 'orders'}`, 'My Orders'], [`${home}/profile`, 'Profile Settings']]),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/85 backdrop-blur">
      <nav className="wrap flex h-16 items-center gap-3">
        <Logo />
        <div className="ml-4 hidden xl:flex">{links}</div>
        <div className="ml-auto hidden w-52 lg:block"><SearchBox /></div>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeSwitch />
          {isPending && <span className="loading loading-spinner loading-sm" />}
          {!isPending && !user && (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Magnetic><Link href="/register" className="btn btn-primary btn-sm max-sm:hidden">Register</Link></Magnetic>
            </>
          )}
          {user && (
            <>
              <Notifications />
              <div className="dropdown dropdown-end">
                <button type="button" className="avatar avatar-placeholder" aria-label="Account menu">
                  <span className="w-9 rounded-full bg-primary text-primary-content">
                    {user.image ? <img src={user.image} alt={user.name} /> : <span>{user.name?.[0]}</span>}
                  </span>
                </button>
                <ul tabIndex={0} className="menu dropdown-content z-50 mt-2 w-52 rounded-box border border-base-300 bg-base-100 shadow-xl">
                  {menu.map(([href, name]) => <li key={name}><Link href={href}>{name}</Link></li>)}
                  <li><button type="button" onClick={logout}>Logout</button></li>
                </ul>
              </div>
            </>
          )}
          <button type="button" className="btn btn-ghost btn-sm btn-square xl:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="wrap flex flex-col gap-1 pb-4 xl:hidden">
          <div className="lg:hidden"><SearchBox onDone={() => setOpen(false)} /></div>
          {links}
          {!user && <Link href="/register" className="btn btn-primary btn-sm sm:hidden">Register</Link>}
        </motion.div>
      )}
    </header>
  );
}

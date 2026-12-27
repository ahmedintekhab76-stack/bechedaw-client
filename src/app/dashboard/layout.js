'use client';
// Protects every dashboard page and draws the sidebar
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from 'motion/react';
import { BadgeCheck, CreditCard, FolderTree, Heart, LayoutDashboard, Package, PlusCircle, ShoppingBag, Star, Store, User, Users, Clock } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { Spinner } from '@/components/ui';

const MENU = {
  user: [['', 'Overview', LayoutDashboard], ['/orders', 'My Orders', ShoppingBag], ['/wishlist', 'Wishlist', Heart], ['/reviews', 'My Reviews', Star], ['/become-seller', 'Become a Seller', Store], ['/profile', 'Profile', User]],
  seller: [['', 'Overview', LayoutDashboard], ['/listings', 'My Listings', Package], ['/listings/create', 'Create Listing', PlusCircle], ['/sales', 'My Sales', CreditCard], ['/purchases', 'My Purchases', ShoppingBag], ['/profile', 'Profile', User]],
  admin: [['', 'Overview', LayoutDashboard], ['/users', 'Users', Users], ['/sellers', 'Sellers', BadgeCheck], ['/listings', 'Listings', Package], ['/categories', 'Categories', FolderTree], ['/orders', 'Orders', ShoppingBag], ['/transactions', 'Transactions', CreditCard], ['/reviews', 'Reviews', Star]],
};

export default function DashboardLayout({ children }) {
  const path = usePathname();
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const area = path.split('/')[2];
  const wrongRole = user && area && area !== user.role;

  useEffect(() => {
    // Wait for the session check, so a page refresh does not send you to login
    if (isPending) return;
    if (!user) router.replace(`/login?next=${path}`);
    else if (wrongRole) router.replace('/unauthorized');
  }, [isPending, user, wrongRole, path, router]);

  if (isPending || !user || wrongRole || !area) return area || isPending ? <Spinner /> : children;

  const base = `/dashboard/${user.role}`;
  const waiting = user.role === 'seller' && user.sellerStatus !== 'approved' && !/\/(purchases|profile)/.test(path);

  return (
    <div className="flex flex-col lg:flex-row">
      <aside className="border-base-300 bg-base-200 lg:min-h-[calc(100vh-4rem)] lg:w-60 lg:border-r">
        <div className="hidden items-center gap-3 p-4 lg:flex">
          <span className="grid size-11 place-items-center overflow-hidden rounded-full bg-primary text-primary-content">{user.image ? <img src={user.image} alt="" /> : user.name[0]}</span>
          <div className="min-w-0"><p className="truncate font-bold">{user.name}</p><p className="text-xs capitalize opacity-60">{user.role}</p></div>
        </div>
        <nav className="flex gap-1 overflow-x-auto p-2 lg:flex-col">
          {MENU[user.role].map(([link, name, Icon]) => (
            <Link key={name} href={base + link} className="relative flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap">
              {path === base + link && <motion.span layoutId="side-pill" className="absolute inset-0 rounded-xl bg-primary" />}
              <span className={`relative flex items-center gap-2 ${path === base + link ? 'text-primary-content' : ''}`}><Icon size={17} />{name}</span>
            </Link>
          ))}
        </nav>
      </aside>
      <section className="min-w-0 flex-1 p-4 pb-24 sm:p-8">
        {waiting ? (
          <div className="panel mx-auto max-w-lg text-center">
            <Clock className="mx-auto text-warning" size={48} />
            <h1 className="mt-3 text-2xl font-extrabold">Seller account {user.sellerStatus}</h1>
            <p className="my-2 opacity-70">{user.sellerStatus === 'pending' ? 'An admin is reviewing your application. You can add your NID or document below.' : 'Your selling access is turned off. Please contact support.'}</p>
            {user.sellerStatus === 'pending' && <Link href="/dashboard/seller/profile" className="btn btn-primary">Upload document</Link>}
          </div>
        ) : children}
      </section>
    </div>
  );
}

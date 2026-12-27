'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { authClient } from '@/lib/auth-client';
import { Spinner } from '@/components/ui';

// Sends each visitor to the correct place
export default function BecomeSeller() {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  useEffect(() => {
    if (isPending) return;
    const user = data?.user;
    if (!user) router.replace('/register');
    else if (user.role === 'user') router.replace('/dashboard/user/become-seller');
    else if (user.role === 'seller') router.replace('/dashboard/seller/listings/create');
    else router.replace('/dashboard/admin');
  }, [data, isPending, router]);
  return <Spinner />;
}

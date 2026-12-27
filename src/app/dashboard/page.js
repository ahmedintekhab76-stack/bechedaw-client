'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { authClient } from '@/lib/auth-client';
import { dashboardPath } from '@/lib/utils';
import { Spinner } from '@/components/ui';

export default function Dashboard() {
  const router = useRouter();
  const { data } = authClient.useSession();
  useEffect(() => { if (data) router.replace(dashboardPath(data.user)); }, [data, router]);
  return <Spinner />;
}

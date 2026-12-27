'use client';
import ProfileForm from '@/components/ProfileForm';
import SellerApplication from '@/components/SellerApplication';
import { authClient } from '@/lib/auth-client';

export default function SellerProfile() {
  const { data } = authClient.useSession();
  return (
    <div className="space-y-6">
      {data?.user.sellerStatus === 'pending' && <SellerApplication />}
      <ProfileForm />
    </div>
  );
}

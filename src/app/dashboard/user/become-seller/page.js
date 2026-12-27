'use client';
import SellerApplication from '@/components/SellerApplication';
import { Title } from '@/components/ui';

export default function Page() {
  return (
    <>
      <Title sub="Send your details and wait for admin approval">Become a Seller</Title>
      <SellerApplication />
    </>
  );
}

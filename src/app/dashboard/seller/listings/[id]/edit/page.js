'use client';
import { useParams } from 'next/navigation';
import { useApi } from '@/lib/api';
import ListingForm from '@/components/ListingForm';
import { Load, Title } from '@/components/ui';

export default function EditListing() {
  const { id } = useParams();
  const state = useApi(`/listings/${id}`);
  return (
    <>
      <Title sub="Saved changes need admin approval again">Edit listing</Title>
      <Load state={state}>{(item) => <ListingForm item={item} />}</Load>
    </>
  );
}

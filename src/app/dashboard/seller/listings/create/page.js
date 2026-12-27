import ListingForm from '@/components/ListingForm';
import { Title } from '@/components/ui';

export default function CreateListing() {
  return (
    <>
      <Title sub="It becomes public after admin approval">Create listing</Title>
      <ListingForm />
    </>
  );
}

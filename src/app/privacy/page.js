import { Title } from '@/components/ui';

const POINTS = [
  'We collect your name, email and profile photo when you register or sign in with Google.',
  'Phone number and address are used only to complete your orders.',
  'Seller documents are visible only to the admin.',
  'Card payments are handled by Stripe. We do not store card numbers.',
  'Messages sent to the shopping assistant may be processed by Google Gemini.',
  'Uploaded product and profile images are stored on imgbb.',
  'We do not sell your data. Contact us to ask for deletion of your account.',
];

export default function Privacy() {
  return (
    <div className="wrap max-w-2xl py-12">
      <Title sub="ahmedintekhab76@gmail.com">Privacy policy</Title>
      <ul className="panel list-disc space-y-3 pl-10">{POINTS.map((p) => <li key={p}>{p}</li>)}</ul>
    </div>
  );
}
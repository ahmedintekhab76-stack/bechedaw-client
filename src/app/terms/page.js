import { Title } from '@/components/ui';

const TERMS = [
  'Sellers must give true information about product condition and price.',
  'Every listing is reviewed by an admin before it becomes public.',
  'Payments are made online and verified by our server.',
  'A paid order can be cancelled for refund only before it is shipped.',
  'Only the buyer of a delivered order can review it, once.',
  'Fake, illegal or abusive content leads to a ban.',
];

export default function Terms() {
  return (
    <div className="wrap max-w-2xl py-12">
      <Title>Terms of use</Title>
      <ol className="panel list-decimal space-y-3 pl-10">{TERMS.map((t) => <li key={t}>{t}</li>)}</ol>
    </div>
  );
}

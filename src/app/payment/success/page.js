import Link from 'next/link';
import { CircleCheck } from 'lucide-react';

export default function Success() {
  return (
    <div className="wrap grid min-h-[60vh] place-items-center text-center">
      {Array.from({ length: 40 }, (_, i) => (
        <span key={i} aria-hidden className="confetti" style={{ left: `${(i * 2.5) % 100}%`, animationDelay: `${(i % 9) * 0.18}s`, background: ['#6a1fb0', '#c2255c', '#ffb443', '#15803d'][i % 4] }} />
      ))}
      <div className="grid place-items-center gap-3">
        <CircleCheck size={72} className="float text-success" />
        <h1 className="text-3xl font-extrabold">Payment successful</h1>
        <p className="opacity-70">Your order is confirmed. The seller has been notified.</p>
        <Link href="/dashboard" className="btn btn-primary">Go to dashboard</Link>
      </div>
    </div>
  );
}

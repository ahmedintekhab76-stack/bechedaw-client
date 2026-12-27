import Link from 'next/link';
import { CircleX } from 'lucide-react';

export default function Cancelled() {
  return (
    <div className="wrap grid min-h-[60vh] place-items-center text-center">
      <div className="grid place-items-center gap-3">
        <CircleX size={72} className="text-error" />
        <h1 className="text-3xl font-extrabold">Payment not completed</h1>
        <p className="opacity-70">No order was confirmed. You can try again from your orders.</p>
        <Link href="/dashboard" className="btn btn-primary">Go to dashboard</Link>
      </div>
    </div>
  );
}

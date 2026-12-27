import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
export default function Unauthorized() {
  return (
    <div className="wrap grid min-h-[60vh] place-items-center text-center">
      <div className="grid place-items-center gap-3">
        <ShieldAlert size={64} className="text-error" />
        <h1 className="text-3xl font-extrabold">You do not have access</h1>
        <p className="opacity-70">Your account role cannot open this page.</p>
        <Link href="/" className="btn btn-primary">Back to home</Link>
      </div>
    </div>
  );
}

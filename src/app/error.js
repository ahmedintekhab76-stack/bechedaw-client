'use client';
import Link from 'next/link';
export default function ErrorPage({ reset }) {
  return (
    <div className="wrap grid min-h-96 place-items-center text-center">
      <div>
        <h1 className="text-3xl font-extrabold">Something went wrong</h1>
        <p className="my-3 opacity-70">Please try again.</p>
        <button type="button" className="btn btn-primary mr-2" onClick={reset}>Try again</button>
        <Link href="/" className="btn">Go home</Link>
      </div>
    </div>
  );
}

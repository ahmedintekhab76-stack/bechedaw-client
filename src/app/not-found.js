import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="wrap grid min-h-[60vh] place-items-center text-center">
      <div>
        <p className="price-tag float text-6xl">404</p>
        <h1 className="mt-6 text-3xl font-extrabold">This item is not on our shelf</h1>
        <p className="my-3 opacity-70">The page you are looking for does not exist.</p>
        <Link href="/" className="btn btn-primary">Back to home</Link>
      </div>
    </div>
  );
}

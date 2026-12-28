import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="wrap py-32">
      <h1 className="display text-7xl text-ink">Page not found</h1>
      <p className="mt-4">
        There is nothing at this address.{' '}
        <Link href="/" className="link">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}

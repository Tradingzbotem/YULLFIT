import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-5xl font-extrabold">404</h1>
      <p className="mt-3 text-white/70">Nie znaleziono strony.</p>
      <div className="mt-6">
        <Link href="/" className="btn btn-primary">Wróć na stronę główną</Link>
      </div>
    </main>
  );
}



import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm shadow-slate-200/40">
        <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Not found</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">This page does not exist.</h1>
        <p className="mt-4 text-slate-600">Go back to the Surah list and continue reading.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white hover:bg-slate-700">
          Back to Surah list
        </Link>
      </div>
    </main>
  );
}

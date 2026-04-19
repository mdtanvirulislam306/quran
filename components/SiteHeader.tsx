import Link from 'next/link';

export default function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div>
          <Link href="/" className="text-xl font-semibold tracking-tight text-slate-900">
            Quran Web App
          </Link>
          <p className="mt-1 text-sm text-slate-600">
            Static Quran reader with translation search and adjustable reading settings.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Browse Surahs
        </Link>
      </div>
    </header>
  );
}

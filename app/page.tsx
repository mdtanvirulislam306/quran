import SurahList from '../components/SurahList';
import { getSurahList } from '../lib/quran';

export default function HomePage() {
  const surahs = getSurahList();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">Quran Reader</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">114 Surahs</h1>
              <p className="mt-4 max-w-2xl text-slate-600 sm:text-lg">
                Browse the complete Surah list with Arabic and English names. Each entry is generated at build time for fast page load and clean navigation.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <SurahList surahs={surahs} />
        </section>
      </div>
    </main>
  );
}

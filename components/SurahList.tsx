import Link from 'next/link';
import type { SurahMeta } from '../lib/quran';

type SurahListProps = {
  surahs: SurahMeta[];
};

export default function SurahList({ surahs }: SurahListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {surahs.map((surah) => (
        <Link
          key={surah.id}
          href={`/surah/${surah.id}`}
          aria-label={`View Surah ${surah.englishName}`}
          className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">Surah {surah.id}</p>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">{surah.englishName}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{surah.englishTranslation}</p>
            </div>
            <p className="arabic-text text-3xl font-semibold text-slate-900">{surah.arabicName}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

import { getStaticSurahParams, getSurahMeta } from '../../../lib/quran';
import AyahViewer from '../../../components/AyahViewer';

export async function generateStaticParams() {
  return getStaticSurahParams();
}

type SurahPageProps = {
  params: {
    id: string;
  };
};

export default function SurahPage({ params }: SurahPageProps) {
  const surah = getSurahMeta(Number(params.id));

  if (!surah) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 sm:px-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-slate-700">Surah not found.</p>
          <div className="mt-4">
            <a href="/" className="inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-700">
              Back to Surah list
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">Surah {surah.id}</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-900 sm:text-5xl">{surah.englishName}</h1>
              <p className="mt-2 text-slate-600">{surah.englishTranslation}</p>
            </div>
            <p className="arabic-text text-5xl font-semibold text-slate-900">{surah.arabicName}</p>
          </div>
        </section>

        <section className="mt-8">
          <AyahViewer surah={surah} />
        </section>
      </div>
    </main>
  );
}

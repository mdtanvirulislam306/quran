'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import SettingsPanel from './SettingsPanel';
import { useSettings } from '../context/SettingsContext';
import type { SurahMeta, Ayah } from '../lib/quran';

type AyahViewerProps = {
  surah: SurahMeta;
};

export default function AyahViewer({ surah }: AyahViewerProps) {
  const { settings } = useSettings();
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [panelOpen, setPanelOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(search), 200);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    async function loadAyahs() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/quran/${surah.id}`);
        if (!response.ok) {
          throw new Error('API request failed');
        }

        const data = await response.json();
        setAyahs(data.ayahs ?? []);
      } catch (fetchError) {
        console.error('Unable to load ayahs:', fetchError);
        setError('Unable to load ayahs. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    }

    loadAyahs();
  }, [surah.id]);

  const filteredAyahs = useMemo(() => {
    if (!debouncedQuery.trim()) return ayahs;
    const lower = debouncedQuery.toLowerCase();
    return ayahs.filter((ayah) => ayah.translation.toLowerCase().includes(lower));
  }, [ayahs, debouncedQuery]);

  const arabicFontFamily = settings.arabicFont === 'Tajawal' ? 'var(--font-arabic-alt)' : 'var(--font-arabic)';

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_0.9fr]">
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">Surah {surah.id}</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900 sm:text-5xl">{surah.englishName}</h1>
            <p className="mt-2 max-w-2xl text-slate-600">{surah.englishTranslation}</p>
          </div>
          <button
            type="button"
            onClick={() => setPanelOpen((state) => !state)}
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700 lg:hidden"
          >
            {panelOpen ? 'Hide settings' : 'Open settings'}
          </button>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-700">Search ayahs</p>
              <p className="mt-1 text-sm leading-6 text-slate-500">Filter by English translation text in the current Surah.</p>
            </div>
            <p className="text-sm font-medium text-slate-500">Showing {filteredAyahs.length} of {ayahs.length}</p>
          </div>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search translation..."
            className="mt-5 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
            aria-label="Search ayah translation"
          />
        </div>

        {error ? (
          <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-rose-700 shadow-sm">
            <p className="font-medium">Unable to load ayahs.</p>
            <p className="mt-2 text-sm text-rose-600">{error}</p>
          </div>
        ) : loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="animate-pulse rounded-[2rem] border border-slate-200 bg-slate-100 p-6" />
            ))}
          </div>
        ) : filteredAyahs.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
            No ayahs matched your search. Try a different phrase.
          </div>
        ) : (
          <div className="space-y-6">
            {filteredAyahs.map((ayah) => (
              <article key={ayah.number} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
                <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
                  <span>Ayah {ayah.number}</span>
                  <span>{surah.id}.{ayah.number}</span>
                </div>
                <p
                  className="mt-5 arabic-text text-right leading-relaxed"
                  style={{ fontFamily: arabicFontFamily, fontSize: `${settings.arabicFontSize}px`, lineHeight: 1.7 }}
                >
                  {ayah.text}
                </p>
                <p className="mt-6 text-slate-700" style={{ fontSize: `${settings.translationFontSize}px`, lineHeight: 1.8 }}>
                  {ayah.translation}
                </p>
              </article>
            ))}
          </div>
        )}

        <div className="mt-6 flex items-center gap-3">
          <Link href="/" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700">
            Back to Surah list
          </Link>
          <span className="text-sm text-slate-500">Tip: use the settings sidebar to adjust font sizes and style.</span>
        </div>
      </section>

      <aside className="space-y-4 lg:self-start">
        <div className={`${panelOpen ? 'block' : 'hidden'} lg:block`}>
          <SettingsPanel />
        </div>
      </aside>
    </div>
  );
}

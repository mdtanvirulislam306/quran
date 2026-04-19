'use client';

import { useSettings } from '../context/SettingsContext';

type SettingsPanelProps = {
  className?: string;
};

export default function SettingsPanel({ className = '' }: SettingsPanelProps) {
  const { settings, setArabicFont, setArabicFontSize, setTranslationFontSize } = useSettings();

  return (
    <div className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40 lg:sticky lg:top-6 lg:max-h-[calc(100vh-5rem)] lg:overflow-y-auto ${className}`}>
      <h2 className="text-lg font-semibold text-slate-900">Reading settings</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">Customize Arabic font and text sizes for better readability.</p>

      <div className="mt-6 space-y-5">
        <div>
          <label className="text-sm font-medium text-slate-700">Arabic font</label>
          <div className="mt-3 flex gap-3">
            {(['Amiri', 'Tajawal'] as const).map((font) => (
              <button
                key={font}
                type="button"
                onClick={() => setArabicFont(font)}
                className={`rounded-2xl border px-4 py-2 text-sm font-medium transition ${
                  settings.arabicFont === font
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {font}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <span>Arabic font size</span>
            <span>{settings.arabicFontSize}px</span>
          </div>
          <input
            type="range"
            min={20}
            max={40}
            value={settings.arabicFontSize}
            onChange={(event) => setArabicFontSize(Number(event.target.value))}
            className="w-full accent-slate-900"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <span>Translation size</span>
            <span>{settings.translationFontSize}px</span>
          </div>
          <input
            type="range"
            min={14}
            max={24}
            value={settings.translationFontSize}
            onChange={(event) => setTranslationFontSize(Number(event.target.value))}
            className="w-full accent-slate-900"
          />
        </div>
      </div>
    </div>
  );
}

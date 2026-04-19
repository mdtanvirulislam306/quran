'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type ArabicFont = 'Amiri' | 'Tajawal';

type SettingsState = {
  arabicFont: ArabicFont;
  arabicFontSize: number;
  translationFontSize: number;
};

const defaultSettings: SettingsState = {
  arabicFont: 'Amiri',
  arabicFontSize: 28,
  translationFontSize: 18,
};

type SettingsContextValue = {
  settings: SettingsState;
  setArabicFont: (font: ArabicFont) => void;
  setArabicFontSize: (size: number) => void;
  setTranslationFontSize: (size: number) => void;
};

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);
const STORAGE_KEY = 'quran-reader-settings';

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SettingsState>(defaultSettings);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as SettingsState;
        setSettings({ ...defaultSettings, ...parsed });
      } catch {
        setSettings(defaultSettings);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const value = useMemo(
    () => ({
      settings,
      setArabicFont: (arabicFont: ArabicFont) => setSettings((prev) => ({ ...prev, arabicFont })),
      setArabicFontSize: (arabicFontSize: number) => setSettings((prev) => ({ ...prev, arabicFontSize })),
      setTranslationFontSize: (translationFontSize: number) => setSettings((prev) => ({ ...prev, translationFontSize })),
    }),
    [settings],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be inside a SettingsProvider');
  }

  return context;
}

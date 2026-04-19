import { Amiri, Inter, Tajawal } from 'next/font/google';

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400'],
  variable: '--font-arabic',
  display: 'swap',
});

export const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400'],
  variable: '--font-arabic-alt',
  display: 'swap',
});

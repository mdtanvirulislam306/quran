import { NextResponse } from 'next/server';
import { getSurahAyahs, getSurahMeta } from '../../../../lib/quran';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const chapterId = Number(params.id);
  const surah = getSurahMeta(chapterId);

  if (!surah) {
    return NextResponse.json({ error: 'Surah not found.' }, { status: 404 });
  }

  try {
    const ayahs = await getSurahAyahs(chapterId);
    return NextResponse.json({ ayahs });
  } catch (error) {
    console.error('API failed for surah', chapterId, error);
    return NextResponse.json(
      { error: 'Unable to load ayahs at this time. Please try again later.' },
      { status: 502 },
    );
  }
}

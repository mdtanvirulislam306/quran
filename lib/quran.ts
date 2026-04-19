export type SurahMeta = {
  id: number;
  arabicName: string;
  englishName: string;
  englishTranslation: string;
};

export type Ayah = {
  number: number;
  text: string;
  translation: string;
};

export const surahList: SurahMeta[] = [
  { id: 1, arabicName: 'الفاتحة', englishName: 'Al-Fātiḥah', englishTranslation: 'The Opening' },
  { id: 2, arabicName: 'البقرة', englishName: 'Al-Baqarah', englishTranslation: 'The Cow' },
  { id: 3, arabicName: 'آل عمران', englishName: 'Āl ʿImrān', englishTranslation: 'The Family of Imran' },
  { id: 4, arabicName: 'النساء', englishName: 'An-Nisāʼ', englishTranslation: 'The Women' },
  { id: 5, arabicName: 'المائدة', englishName: 'Al-Māʼidah', englishTranslation: 'The Table Spread' },
  { id: 6, arabicName: 'الأنعام', englishName: 'Al-Anʿām', englishTranslation: 'The Cattle' },
  { id: 7, arabicName: 'الأعراف', englishName: 'Al-Aʿrāf', englishTranslation: 'The Heights' },
  { id: 8, arabicName: 'الأنفال', englishName: 'Al-Anfāl', englishTranslation: 'The Spoils of War' },
  { id: 9, arabicName: 'التوبة', englishName: 'At-Tawbah', englishTranslation: 'The Repentance' },
  { id: 10, arabicName: 'يونس', englishName: 'Yūnus', englishTranslation: 'Jonah' },
  { id: 11, arabicName: 'هود', englishName: 'Hūd', englishTranslation: 'Hud' },
  { id: 12, arabicName: 'يوسف', englishName: 'Yūsuf', englishTranslation: 'Joseph' },
  { id: 13, arabicName: 'الرعد', englishName: 'Ar-Raʿd', englishTranslation: 'The Thunder' },
  { id: 14, arabicName: 'إبراهيم', englishName: 'Ibrāhīm', englishTranslation: 'Abraham' },
  { id: 15, arabicName: 'الحجر', englishName: 'Al-Ḥijr', englishTranslation: 'The Rocky Tract' },
  { id: 16, arabicName: 'النحل', englishName: 'An-Naḥl', englishTranslation: 'The Bee' },
  { id: 17, arabicName: 'الإسراء', englishName: 'Al-Isrāʼ', englishTranslation: 'The Night Journey' },
  { id: 18, arabicName: 'الكهف', englishName: 'Al-Kahf', englishTranslation: 'The Cave' },
  { id: 19, arabicName: 'مريم', englishName: 'Maryam', englishTranslation: 'Mary' },
  { id: 20, arabicName: 'طه', englishName: 'Ṭāhā', englishTranslation: 'Ta-Ha' },
  { id: 21, arabicName: 'الأنبياء', englishName: 'Al-Anbiyāʼ', englishTranslation: 'The Prophets' },
  { id: 22, arabicName: 'الحج', englishName: 'Al-Ḥajj', englishTranslation: 'The Pilgrimage' },
  { id: 23, arabicName: 'المؤمنون', englishName: 'Al-Muʾminūn', englishTranslation: 'The Believers' },
  { id: 24, arabicName: 'النور', englishName: 'An-Nūr', englishTranslation: 'The Light' },
  { id: 25, arabicName: 'الفرقان', englishName: 'Al-Furqān', englishTranslation: 'The Criterion' },
  { id: 26, arabicName: 'الشعراء', englishName: 'Ash-Shuʿarāʼ', englishTranslation: 'The Poets' },
  { id: 27, arabicName: 'النمل', englishName: 'An-Naml', englishTranslation: 'The Ant' },
  { id: 28, arabicName: 'القصص', englishName: 'Al-Qaṣaṣ', englishTranslation: 'The Stories' },
  { id: 29, arabicName: 'العنكبوت', englishName: 'Al-ʿAnkabūt', englishTranslation: 'The Spider' },
  { id: 30, arabicName: 'الروم', englishName: 'Ar-Rūm', englishTranslation: 'The Romans' },
  { id: 31, arabicName: 'لقمان', englishName: 'Luqmān', englishTranslation: 'Luqman' },
  { id: 32, arabicName: 'السجدة', englishName: 'As-Sajdah', englishTranslation: 'The Prostration' },
  { id: 33, arabicName: 'الأحزاب', englishName: 'Al-Aḥzāb', englishTranslation: 'The Combined Forces' },
  { id: 34, arabicName: 'سبإ', englishName: 'Sabaʼ', englishTranslation: 'Sheba' },
  { id: 35, arabicName: 'فاطر', englishName: 'Fāṭir', englishTranslation: 'The Originator' },
  { id: 36, arabicName: 'يس', englishName: 'Yā Sīn', englishTranslation: 'Ya-Sin' },
  { id: 37, arabicName: 'الصافات', englishName: 'Aṣ-Ṣāffāt', englishTranslation: 'Those Who Set The Ranks' },
  { id: 38, arabicName: 'ص', englishName: 'Ṣād', englishTranslation: 'Sad' },
  { id: 39, arabicName: 'الزمر', englishName: 'Az-Zumar', englishTranslation: 'The Troops' },
  { id: 40, arabicName: 'غافر', englishName: 'Ghāfir', englishTranslation: 'The Forgiver' },
  { id: 41, arabicName: 'فصلت', englishName: 'Fuṣṣilat', englishTranslation: 'Explained in Detail' },
  { id: 42, arabicName: 'الشورى', englishName: 'Ash-Shūrā', englishTranslation: 'The Consultation' },
  { id: 43, arabicName: 'الزخرف', englishName: 'Az-Zukhruf', englishTranslation: 'The Ornaments of Gold' },
  { id: 44, arabicName: 'الدخان', englishName: 'Ad-Dukhān', englishTranslation: 'The Smoke' },
  { id: 45, arabicName: 'الجاثية', englishName: 'Al-Jāthiyah', englishTranslation: 'The Crouching' },
  { id: 46, arabicName: 'الأحقاف', englishName: 'Al-Aḥqāf', englishTranslation: 'The Wind-Curved Sandhills' },
  { id: 47, arabicName: 'محمد', englishName: 'Muḥammad', englishTranslation: 'Muhammad' },
  { id: 48, arabicName: 'الفتح', englishName: 'Al-Fatḥ', englishTranslation: 'The Victory' },
  { id: 49, arabicName: 'الحجرات', englishName: 'Al-Ḥujurāt', englishTranslation: 'The Rooms' },
  { id: 50, arabicName: 'ق', englishName: 'Qāf', englishTranslation: 'Qaf' },
  { id: 51, arabicName: 'الذاريات', englishName: 'Aḍ-Ḍhāriyāt', englishTranslation: 'The Winnowing Winds' },
  { id: 52, arabicName: 'الطور', englishName: 'Aṭ-Ṭūr', englishTranslation: 'The Mount' },
  { id: 53, arabicName: 'النجم', englishName: 'An-Najm', englishTranslation: 'The Star' },
  { id: 54, arabicName: 'القمر', englishName: 'Al-Qamar', englishTranslation: 'The Moon' },
  { id: 55, arabicName: 'الرحمن', englishName: 'Ar-Raḥmān', englishTranslation: 'The Most Merciful' },
  { id: 56, arabicName: 'الواقعة', englishName: 'Al-Wāqiʿah', englishTranslation: 'The Inevitable' },
  { id: 57, arabicName: 'الحديد', englishName: 'Al-Ḥadīd', englishTranslation: 'The Iron' },
  { id: 58, arabicName: 'المجادلة', englishName: 'Al-Mujādilah', englishTranslation: 'The Pleading Woman' },
  { id: 59, arabicName: 'الحشر', englishName: 'Al-Ḥashr', englishTranslation: 'The Exile' },
  { id: 60, arabicName: 'الممتحنة', englishName: 'Al-Mumtaḥanah', englishTranslation: 'She that is to be examined' },
  { id: 61, arabicName: 'الصف', englishName: 'As-Ṣaff', englishTranslation: 'The Ranks' },
  { id: 62, arabicName: 'الجمعة', englishName: 'Al-Jumuʿah', englishTranslation: 'The Congregation' },
  { id: 63, arabicName: 'المنافقون', englishName: 'Al-Munāfiqūn', englishTranslation: 'The Hypocrites' },
  { id: 64, arabicName: 'التغابن', englishName: 'At-Taghābun', englishTranslation: 'Mutual Disillusion' },
  { id: 65, arabicName: 'الطلاق', englishName: 'Aṭ-Ṭalāq', englishTranslation: 'The Divorce' },
  { id: 66, arabicName: 'التحريم', englishName: 'At-Taḥrīm', englishTranslation: 'The Prohibition' },
  { id: 67, arabicName: 'الملك', englishName: 'Al-Mulk', englishTranslation: 'The Sovereignty' },
  { id: 68, arabicName: 'القلم', englishName: 'Al-Qalam', englishTranslation: 'The Pen' },
  { id: 69, arabicName: 'الحاقة', englishName: 'Al-Ḥāqqah', englishTranslation: 'The Reality' },
  { id: 70, arabicName: 'المعارج', englishName: 'Al-Maʿārij', englishTranslation: 'The Ascending Stairways' },
  { id: 71, arabicName: 'نوح', englishName: 'Nūḥ', englishTranslation: 'Noah' },
  { id: 72, arabicName: 'الجن', englishName: 'Al-Jinn', englishTranslation: 'The Jinn' },
  { id: 73, arabicName: 'المزمل', englishName: 'Al-Muzzammil', englishTranslation: 'The Enshrouded One' },
  { id: 74, arabicName: 'المدثر', englishName: 'Al-Muddaththir', englishTranslation: 'The Cloaked One' },
  { id: 75, arabicName: 'القيامة', englishName: 'Al-Qiyāmah', englishTranslation: 'The Resurrection' },
  { id: 76, arabicName: 'الإنسان', englishName: 'Al-Insān', englishTranslation: 'The Human' },
  { id: 77, arabicName: 'المرسلات', englishName: 'Al-Mursalāt', englishTranslation: 'Those Sent Forth' },
  { id: 78, arabicName: 'النبإ', englishName: 'An-Nabaʼ', englishTranslation: 'The Tidings' },
  { id: 79, arabicName: 'النازعات', englishName: 'An-Nāziʿāt', englishTranslation: 'Those Who Drag Forth' },
  { id: 80, arabicName: 'عبس', englishName: 'ʿAbasa', englishTranslation: 'He Frowned' },
  { id: 81, arabicName: 'التكوير', englishName: 'At-Takwīr', englishTranslation: 'The Overthrowing' },
  { id: 82, arabicName: 'الإنفطار', englishName: 'Al-Infiṭār', englishTranslation: 'The Cleaving' },
  { id: 83, arabicName: 'المطففين', englishName: 'Al-Muṭaffifīn', englishTranslation: 'Defrauding' },
  { id: 84, arabicName: 'الإنشقاق', englishName: 'Al-Inshiqāq', englishTranslation: 'The Splitting Open' },
  { id: 85, arabicName: 'البروج', englishName: 'Al-Burūj', englishTranslation: 'The Constellaions' },
  { id: 86, arabicName: 'الطارق', englishName: 'Aṭ-Ṭāriq', englishTranslation: 'The Nightcomer' },
  { id: 87, arabicName: 'الأعلى', englishName: 'Al-Aʿlā', englishTranslation: 'The Most High' },
  { id: 88, arabicName: 'الغاشية', englishName: 'Al-Ghāshiyah', englishTranslation: 'The Overwhelming' },
  { id: 89, arabicName: 'الفجر', englishName: 'Al-Fajr', englishTranslation: 'The Dawn' },
  { id: 90, arabicName: 'البلد', englishName: 'Al-Balad', englishTranslation: 'The City' },
  { id: 91, arabicName: 'الشمس', englishName: 'Ash-Shams', englishTranslation: 'The Sun' },
  { id: 92, arabicName: 'الليل', englishName: 'Al-Layl', englishTranslation: 'The Night' },
  { id: 93, arabicName: 'الضحى', englishName: 'Ad-Duḥā', englishTranslation: 'The Morning Hours' },
  { id: 94, arabicName: 'الشرح', englishName: 'Ash-Sharḥ', englishTranslation: 'The Relief' },
  { id: 95, arabicName: 'التين', englishName: 'At-Tīn', englishTranslation: 'The Fig' },
  { id: 96, arabicName: 'العلق', englishName: 'Al-ʿAlaq', englishTranslation: 'The Clot' },
  { id: 97, arabicName: 'القدر', englishName: 'Al-Qadr', englishTranslation: 'The Power' },
  { id: 98, arabicName: 'البينة', englishName: 'Al-Bayyinah', englishTranslation: 'The Clear Proof' },
  { id: 99, arabicName: 'الزلزلة', englishName: 'Az-Zalzalah', englishTranslation: 'The Earthquake' },
  { id: 100, arabicName: 'العاديات', englishName: 'Al-ʿĀdiyāt', englishTranslation: 'The Chargers' },
  { id: 101, arabicName: 'القارعة', englishName: 'Al-Qāriʿah', englishTranslation: 'The Calamity' },
  { id: 102, arabicName: 'التكاثر', englishName: 'At-Takāthur', englishTranslation: 'The Rivalry in world increase' },
  { id: 103, arabicName: 'العصر', englishName: 'Al-ʿAṣr', englishTranslation: 'The Declining Day' },
  { id: 104, arabicName: 'الهمزة', englishName: 'Al-Humazah', englishTranslation: 'The Traducer' },
  { id: 105, arabicName: 'الفيل', englishName: 'Al-Fīl', englishTranslation: 'The Elephant' },
  { id: 106, arabicName: 'قريش', englishName: 'Quraysh', englishTranslation: 'Quraysh' },
  { id: 107, arabicName: 'الماعون', englishName: 'Al-Māʿūn', englishTranslation: 'The Small Kindnesses' },
  { id: 108, arabicName: 'الكوثر', englishName: 'Al-Kawthar', englishTranslation: 'The Abundance' },
  { id: 109, arabicName: 'الكافرون', englishName: 'Al-Kāfirūn', englishTranslation: 'The Disbelievers' },
  { id: 110, arabicName: 'النصر', englishName: 'An-Naṣr', englishTranslation: 'Divine Support' },
  { id: 111, arabicName: 'المسد', englishName: 'Al-Masad', englishTranslation: 'The Palm Fiber' },
  { id: 112, arabicName: 'الإخلاص', englishName: 'Al-Ikhlāṣ', englishTranslation: 'Sincerity' },
  { id: 113, arabicName: 'الفلق', englishName: 'Al-Falaq', englishTranslation: 'The Daybreak' },
  { id: 114, arabicName: 'الناس', englishName: 'An-Nās', englishTranslation: 'Mankind' },
];

export function getSurahList(): SurahMeta[] {
  return surahList;
}

export function getSurahMeta(id: number): SurahMeta | undefined {
  return surahList.find((surah) => surah.id === id);
}

export function getStaticSurahParams() {
  return surahList.map((surah) => ({ id: surah.id.toString() }));
}

async function fetchSurahEdition(id: number, edition: string) {
  const response = await fetch(`https://api.alquran.cloud/v1/surah/${id}/${edition}`, {
    cache: 'force-cache',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${edition} for surah ${id}`);
  }

  return response.json() as Promise<{ data: { ayahs: Array<{ numberInSurah: number; text: string }> } }>;
}

export async function getSurahAyahs(id: number): Promise<Ayah[]> {
  const [arabicData, translationData] = await Promise.all([
    fetchSurahEdition(id, 'ar.alafasy'),
    fetchSurahEdition(id, 'en.asad'),
  ]);

  const arabicAyahs = arabicData.data.ayahs;
  const translationAyahs = translationData.data.ayahs;

  return arabicAyahs.map((ayah, index) => ({
    number: ayah.numberInSurah,
    text: ayah.text,
    translation: translationAyahs[index]?.text ?? '',
  }));
}

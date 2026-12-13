const STORAGE_KEY = 'vidyaparent_maze_db_v1';

const initialData = {
  users: [
    {
      id: 1,
      name: 'Bunda Rina',
      email: 'bunda@vidyaparent.id',
      password: 'password123',
      role: 'parent',
    },
  ],
  children: [
    {
      id: 101,
      user_id: 1,
      name: 'Arka Pratama',
      birth_date: '2024-06-15',
      gender: 'L',
      birth_weight: 3.2,
      birth_height: 49,
    },
  ],
  screenings: [
    {
      id: 501,
      child_id: 101,
      type: 'KPSP',
      age_months: 18,
      score: 9,
      status: 'Sesuai Umur',
      recommendation: 'Perkembangan anak sesuai dengan tahap usianya. Teruskan stimulasi rutin.',
      created_at: '2026-11-20T08:30:00.000Z',
    },
  ],
  articles: [
    {
      id: 1,
      title: 'Panduan Stimulasi Bicara Anak Usia 12–24 Bulan',
      category: 'Komunikasi & Bahasa',
      summary: 'Cara praktis melatih kosakata pertama si kecil melalui aktivitas harian.',
      content: 'Ajak anak berbicara sesering mungkin saat mandi, makan, atau bermain. Gunakan kalimat pendek dan jelas...',
      created_at: '2026-10-01',
    },
    {
      id: 2,
      title: 'Mengenal Tahapan Motorik Kasar Balita',
      category: 'Motorik Kasar',
      summary: 'Tanda-tanda kesiapan anak berjalan, berlari, dan melompat sesuai usia.',
      content: 'Setiap anak memiliki ritme perkembangan motorik yang unik, namun pemantauan berkala tetap penting...',
      created_at: '2026-10-12',
    },
    {
      id: 3,
      title: 'Deteksi Dini Perilaku dan Emosi dengan BPSC',
      category: 'Sosial & Emosi',
      summary: 'Memahami respons emosional dan adaptasi anak sejak dini.',
      content: 'Baby Pediatric Symptom Checklist membantu orang tua mengenali pola perilaku yang memerlukan perhatian...',
      created_at: '2026-11-05',
    },
  ],
};

export const getDb = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  }
  return JSON.parse(raw);
};

export const saveDb = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const resetDb = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
  return initialData;
};

export const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));
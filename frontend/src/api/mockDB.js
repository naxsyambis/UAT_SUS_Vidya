const STORAGE_KEY = 'vidyaparent_maze_db_v2';

const initialData = {
  users: [
    {
      id: 1,
      name: 'Bunda Rina',
      nama_lengkap: 'Bunda Rina',
      nama_panggilan: 'Rina',
      usia_orang_tua: 29,
      email: 'bunda@vidyaparent.id',
      password: 'password123',
      role: 'parent',
      onboarding_completed: true,
      has_completed_onboarding: true,
      is_onboarded: true,
    },
  ],
  children: [
    {
      id: 101,
      user_id: 1,
      name: 'Arka Pratama',
      nama: 'Arka Pratama',
      birth_date: '2025-06-15',
      tanggal_lahir: '2025-06-15',
      gender: 'L',
      jenis_kelamin: 'L',
      birth_weight: 3.2,
      birth_height: 49,
    },
  ],
  screenings: [
    {
      id: 501,
      child_id: 101,
      type: 'KPSP',
      jenis: 'KPSP',
      age_months: 18,
      usia_bulan: 18,
      score: 9,
      skor: 9,
      status: 'Sesuai Umur',
      recommendation: 'Perkembangan anak sesuai dengan tahap usianya. Teruskan stimulasi rutin.',
      rekomendasi: 'Perkembangan anak sesuai dengan tahap usianya. Teruskan stimulasi rutin.',
      created_at: '2026-11-20T08:30:00.000Z',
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

export const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));
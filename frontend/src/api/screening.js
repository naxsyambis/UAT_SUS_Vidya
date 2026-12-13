import { getDb, saveDb, delay } from './mockDB';

export const getScreenings = async (childId = null) => {
  await delay();
  const db = getDb();
  if (childId) {
    return db.screenings.filter((s) => String(s.child_id) === String(childId));
  }
  return db.screenings;
};

export const submitScreening = async (payload) => {
  await delay(300);
  const db = getDb();

  const answers = payload.answers || payload.jawaban || [];
  const yesCount = Array.isArray(answers)
    ? answers.filter((a) => a === true || a === 'ya' || a === 'Ya' || a === 1 || a?.answer === 'ya').length
    : 0;
  const score = payload.score ?? payload.skor ?? (answers.length > 0 ? yesCount : 9);

  let status = payload.status || 'Sesuai Umur';
  let recommendation =
    payload.recommendation ||
    payload.rekomendasi ||
    'Perkembangan anak baik. Lanjutkan stimulasi sesuai kelompok usia dan pantau secara berkala.';

  if (score <= 6) {
    status = 'Penyimpangan';
    recommendation = 'Disarankan untuk berkonsultasi lebih lanjut dengan tenaga kesehatan atau dokter anak.';
  } else if (score <= 8) {
    status = 'Meragukan';
    recommendation = 'Lakukan stimulasi lebih intensif selama 2 minggu dan jadwalkan evaluasi ulang.';
  }

  const newRecord = {
    id: Date.now(),
    child_id: payload.child_id || payload.anak_id || db.children[0]?.id || 101,
    type: payload.type || payload.jenis || 'KPSP',
    jenis: payload.type || payload.jenis || 'KPSP',
    age_months: payload.age_months || payload.usia_bulan || 18,
    usia_bulan: payload.age_months || payload.usia_bulan || 18,
    score,
    skor: score,
    status,
    recommendation,
    rekomendasi: recommendation,
    answers,
    created_at: new Date().toISOString(),
  };

  db.screenings.unshift(newRecord);
  saveDb(db);
  return newRecord;
};

export const getScreeningDetail = async (id) => {
  await delay();
  const db = getDb();
  return db.screenings.find((s) => String(s.id) === String(id)) || db.screenings[0];
};

export const getScreeningResult = getScreeningDetail;

export const getScreeningQuestions = async (type = 'KPSP', ageMonths = 18) => {
  await delay();
  return {
    type,
    age_months: ageMonths,
    questions: [
      { id: 1, text: 'Apakah anak dapat berjalan sendiri tanpa berpegangan?', pertanyaan: 'Apakah anak dapat berjalan sendiri tanpa berpegangan?' },
      { id: 2, text: 'Apakah anak dapat mengucapkan minimal 3 kata yang bermakna selain mama/papa?', pertanyaan: 'Apakah anak dapat mengucapkan minimal 3 kata yang bermakna selain mama/papa?' },
      { id: 3, text: 'Apakah anak dapat menumpuk 2 buah kubus tanpa jatuh?', pertanyaan: 'Apakah anak dapat menumpuk 2 buah kubus tanpa jatuh?' },
      { id: 4, text: 'Apakah anak menunjuk sesuatu yang diinginkannya?', pertanyaan: 'Apakah anak menunjuk sesuatu yang diinginkannya?' },
      { id: 5, text: 'Apakah anak merespons saat namanya dipanggil?', pertanyaan: 'Apakah anak merespons saat namanya dipanggil?' },
      { id: 6, text: 'Apakah anak dapat memegang cangkir dan minum sendiri?', pertanyaan: 'Apakah anak dapat memegang cangkir dan minum sendiri?' },
      { id: 7, text: 'Apakah anak meniru pekerjaan rumah tangga sederhana?', pertanyaan: 'Apakah anak meniru pekerjaan rumah tangga sederhana?' },
      { id: 8, text: 'Apakah anak dapat membungkuk untuk memungut mainan lalu berdiri kembali?', pertanyaan: 'Apakah anak dapat membungkuk untuk memungut mainan lalu berdiri kembali?' },
      { id: 9, text: 'Apakah anak dapat menggelindingkan bola ke arah pemeriksa?', pertanyaan: 'Apakah anak dapat menggelindingkan bola ke arah pemeriksa?' },
      { id: 10, text: 'Apakah anak menunjukkan rasa ingin tahu terhadap benda baru?', pertanyaan: 'Apakah anak menunjukkan rasa ingin tahu terhadap benda baru?' },
    ],
  };
};
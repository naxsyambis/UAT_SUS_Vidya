import { getDb, saveDb, delay } from './mockDB';

export const getChildren = async () => {
  await delay();
  return getDb().children;
};

export const getChildById = async (id) => {
  await delay();
  return getDb().children.find((c) => String(c.id) === String(id)) || null;
};

export const getChild = getChildById;

export const createChild = async (childData) => {
  await delay();
  const db = getDb();
  const nama = childData.nama || childData.name || 'Si Kecil';
  const tanggalLahir = childData.tanggal_lahir || childData.birth_date || '2025-01-01';
  const jenisKelamin = childData.jenis_kelamin || childData.gender || 'L';

  const newChild = {
    id: Date.now(),
    user_id: 1,
    ...childData,
    name: nama,
    nama,
    birth_date: tanggalLahir,
    tanggal_lahir: tanggalLahir,
    gender: jenisKelamin,
    jenis_kelamin: jenisKelamin,
  };
  db.children.push(newChild);
  saveDb(db);
  return newChild;
};

export const updateChild = async (id, childData) => {
  await delay();
  const db = getDb();
  const index = db.children.findIndex((c) => String(c.id) === String(id));
  if (index !== -1) {
    const nama = childData.nama || childData.name || db.children[index].name;
    const tanggalLahir = childData.tanggal_lahir || childData.birth_date || db.children[index].birth_date;
    const jenisKelamin = childData.jenis_kelamin || childData.gender || db.children[index].gender;

    db.children[index] = {
      ...db.children[index],
      ...childData,
      name: nama,
      nama,
      birth_date: tanggalLahir,
      tanggal_lahir: tanggalLahir,
      gender: jenisKelamin,
      jenis_kelamin: jenisKelamin,
    };
    saveDb(db);
    return db.children[index];
  }
  return null;
};

export const deleteChild = async (id) => {
  await delay();
  const db = getDb();
  db.children = db.children.filter((c) => String(c.id) !== String(id));
  saveDb(db);
  return { success: true };
};
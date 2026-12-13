import { getDb, saveDb, delay } from './mockDB';

export const login = async ({ email, password }) => {
  await delay();
  const db = getDb();
  let user = db.users.find((u) => u.email === email);

  if (!user) {
    const defaultName = email.split('@')[0] || 'Orang Tua';
    user = {
      id: Date.now(),
      name: defaultName,
      nama_lengkap: defaultName,
      nama_panggilan: defaultName,
      email,
      password,
      role: 'parent',
      onboarding_completed: true,
      has_completed_onboarding: true,
      is_onboarded: true,
    };
    db.users.push(user);
    saveDb(db);
  }

  const token = `mock-token-${user.id}`;
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));

  return { token, user };
};

export const register = async (payload) => {
  await delay();
  const db = getDb();
  const nama = payload.nama_lengkap || payload.name || payload.email?.split('@')[0] || 'Orang Tua';
  const newUser = {
    id: Date.now(),
    name: nama,
    nama_lengkap: nama,
    nama_panggilan: nama.split(' ')[0],
    email: payload.email,
    password: payload.password,
    role: 'parent',
    onboarding_completed: false,
    has_completed_onboarding: false,
    is_onboarded: false,
  };
  db.users.push(newUser);
  saveDb(db);

  const token = `mock-token-${newUser.id}`;
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(newUser));

  return { token, user: newUser };
};

export const completeOnboarding = async (payload) => {
  await delay();
  const db = getDb();
  const saved = localStorage.getItem('user');
  const currentUser = saved ? JSON.parse(saved) : db.users[0];

  const updatedUser = {
    ...currentUser,
    name: payload.nama_panggilan || currentUser.name,
    nama_lengkap: currentUser.nama_lengkap || payload.nama_panggilan || currentUser.name,
    nama_panggilan: payload.nama_panggilan || currentUser.nama_panggilan,
    usia_orang_tua: payload.usia_orang_tua || 28,
    onboarding_completed: true,
    has_completed_onboarding: true,
    is_onboarded: true,
  };

  const userIdx = db.users.findIndex((u) => u.id === currentUser.id);
  if (userIdx !== -1) {
    db.users[userIdx] = updatedUser;
  } else {
    db.users.push(updatedUser);
  }

  if (payload.bayi) {
    const newChild = {
      id: Date.now(),
      user_id: updatedUser.id,
      name: payload.bayi.nama,
      nama: payload.bayi.nama,
      birth_date: payload.bayi.tanggal_lahir,
      tanggal_lahir: payload.bayi.tanggal_lahir,
      gender: payload.bayi.jenis_kelamin,
      jenis_kelamin: payload.bayi.jenis_kelamin,
    };
    db.children.push(newChild);
  }

  saveDb(db);
  localStorage.setItem('user', JSON.stringify(updatedUser));

  return { user: updatedUser };
};

export const getCurrentUser = async () => {
  await delay(100);
  const saved = localStorage.getItem('user');
  if (saved) return JSON.parse(saved);
  return getDb().users[0];
};

export const logout = async () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const loginUser = login;
export const registerUser = register;
export const logoutUser = logout;
export const me = getCurrentUser;
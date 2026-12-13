import { getDb, saveDb, delay } from './mockDB';

export const login = async ({ email, password }) => {
  await delay();
  const db = getDb();
  let user = db.users.find((u) => u.email === email);

  if (!user) {
    user = {
      id: Date.now(),
      name: email.split('@')[0] || 'Orang Tua',
      email,
      password,
      role: 'parent',
      onboarding_completed: true,
    };
    db.users.push(user);
    saveDb(db);
  }

  const token = `mock-token-${user.id}`;
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));

  return { token, user };
};

export const register = async ({ name, email, password }) => {
  await delay();
  const db = getDb();
  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    role: 'parent',
    onboarding_completed: false,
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
    ...payload,
    onboarding_completed: true,
  };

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

// Alias untuk kompatibilitas
export const loginUser = login;
export const registerUser = register;
export const logoutUser = logout;
export const me = getCurrentUser;
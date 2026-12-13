import { getDb, saveDb, delay } from './mockDB';
export const getChild = getChildById;

export const getChildren = async () => {
  await delay();
  const db = getDb();
  return db.children;
};

export const getChildById = async (id) => {
  await delay();
  const db = getDb();
  return db.children.find((c) => String(c.id) === String(id));
};

export const createChild = async (childData) => {
  await delay();
  const db = getDb();
  const newChild = {
    id: Date.now(),
    user_id: 1,
    ...childData,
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
    db.children[index] = { ...db.children[index], ...childData };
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
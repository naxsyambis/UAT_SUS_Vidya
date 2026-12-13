import { delay } from './mockDB';

export const api = async (_endpoint, options = {}) => {
  await delay();
  return {
    success: true,
    data: options.body ? JSON.parse(options.body) : [],
  };
};

api.get = async () => {
  await delay();
  return { data: { data: [] } };
};

api.post = async (_url, payload) => {
  await delay();
  return { data: { success: true, data: payload } };
};

api.put = async (_url, payload) => {
  await delay();
  return { data: { success: true, data: payload } };
};

api.patch = async (_url, payload) => {
  await delay();
  return { data: { success: true, data: payload } };
};

api.delete = async () => {
  await delay();
  return { data: { success: true } };
};

export default api;
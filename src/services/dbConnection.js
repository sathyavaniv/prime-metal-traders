import db from '../data/db.json';

export const connectToDummyDb = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 'connected',
        database: 'local-json-db',
        connectedAt: new Date().toISOString()
      });
    }, 300);
  });
};

export const getCollection = async (collectionName) => {
  await connectToDummyDb();
  return db[collectionName] ?? [];
};

export const getProfile = async () => {
  await connectToDummyDb();
  return db.profile;
};

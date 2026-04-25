import { db } from '../db/sqlite';

export const getUsers = () => {
  return db.getAllSync('SELECT * FROM users');
};

export const addUser = (name: string) => {
  db.runSync('INSERT INTO users (name) VALUES (?)', [name]);
};
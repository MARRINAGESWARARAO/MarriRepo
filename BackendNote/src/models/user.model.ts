import { db } from '../config/db';

export const findUserByEmail = async (email: string) => {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return (rows as any[])[0];
};

export const createUser = async (email: string, name?: string, password?: string, authMethod = 'email') => {
  const [result] = await db.query(
    'INSERT INTO users (email, name, password, auth_method) VALUES (?, ?, ?, ?)',
    [email, name || null, password || null, authMethod]
  );
  return (result as any).insertId;
};

export const getUserById = async (id: number) => {
  const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
  return (rows as any[])[0];
};

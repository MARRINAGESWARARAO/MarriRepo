import { db } from '../config/db';

export const getNotesByUser = async (userId: number) => {
  const [rows] = await db.query('SELECT * FROM notes WHERE user_id = ?', [userId]);
  return rows as any[];
};

export const createNote = async (userId: number, content: string) => {
  const [result] = await db.query(
    'INSERT INTO notes (content, user_id) VALUES (?, ?)',
    [content, userId]
  );
  return (result as any).insertId;
};

export const deleteNoteById = async (noteId: number, userId: number) => {
  const [rows] = await db.query('SELECT * FROM notes WHERE id = ? AND user_id = ?', [noteId, userId]);
  const note = (rows as any[])[0];
  if (!note) return false;

  await db.query('DELETE FROM notes WHERE id = ?', [noteId]);
  return true;
};

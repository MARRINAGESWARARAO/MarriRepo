import { Request, Response } from 'express';
import { db } from '../config/db';

export const getNotes = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const [notes] = await db.query('SELECT * FROM notes WHERE user_id = ?', [userId]);
  res.json(notes);
};

export const createNote = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    const { content } = req.body;
    console.log('createNote userId:', userId, 'content:', content);
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }
    if (!content || typeof content !== 'string' || !content.trim()) {
      return res.status(400).json({ message: 'Note content is required' });
    }
    const [result] = await db.query('INSERT INTO notes (content, user_id) VALUES (?, ?)', [content, userId]);
    const noteId = (result as any).insertId;
    res.status(201).json({ id: noteId, content, user_id: userId });
  } catch (err) {
    console.error('Error creating note:', err);
    res.status(500).json({ message: 'Failed to create note' });
  }
};

export const deleteNote = async (req: Request, res: Response) => {
  const noteId = req.params.id;
  const userId = (req as any).user.id;
  const [rows] = await db.query('SELECT * FROM notes WHERE id = ? AND user_id = ?', [noteId, userId]);

  if ((rows as any[]).length === 0) return res.status(404).json({ message: 'Note not found' });

  await db.query('DELETE FROM notes WHERE id = ?', [noteId]);
  res.json({ message: 'Note deleted' });
};



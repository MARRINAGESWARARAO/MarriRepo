import { Router } from 'express';
import { getNotes, createNote, deleteNote } from '../controllers/note.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// GET /api/notes - get all notes for authenticated user
router.get('/', authenticate, getNotes);

// POST /api/notes - create a note for authenticated user
router.post('/', authenticate, createNote);

// DELETE /api/notes/:id - delete a note by id for authenticated user
router.delete('/:id', authenticate, deleteNote);

export default router;

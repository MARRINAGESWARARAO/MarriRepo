// File: src/components/NoteCard.tsx

import React from 'react';
// import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
  return (
    <div className="note-card">
      <p>{note.content}</p>
      <div className="note-footer">
        <small>{new Date(note.createdAt).toLocaleString()}</small>
        <button onClick={() => onDelete(note.id)} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;

export interface Note {
  id: string;
  content: string;
  createdAt: string | number;
}
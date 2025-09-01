

import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { User } from "../types";
import { Trash } from "lucide-react";
import api from '../api';

interface Note {
  id: number;
  content: string;
}

interface DashboardProps {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const Dashboard: React.FC<DashboardProps> = ({ user, setUser }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [showInput, setShowInput] = useState(false);
  const [noteInput, setNoteInput] = useState("");

  // Fetch notes on mount
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await api.get('/notes', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setNotes(res.data); // backend returns array of {id, content, user_id}
      } catch (err) {
        setNotes([]);
      }
    };
    fetchNotes();
  }, []);

  const handleAddNoteClick = () => {
    setShowInput(true);
    setNoteInput("");
  };

  const handleSaveNote = async () => {
    if (noteInput.trim() !== "") {
      try {
        const token = localStorage.getItem('token');
        const res = await api.post('/notes', { content: noteInput }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setNotes([...notes, { id: res.data.id, content: res.data.content }]);
        setShowInput(false);
        setNoteInput("");
      } catch (err) {
        console.error(err);
        alert('Failed to add note');
      }
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotes(notes.filter((note) => note.id !== id));
    } catch (err) {
      alert('Failed to delete note');
    }
  };

  const handleSignOut = () => {
    setUser(null);
    window.location.href = "/";
  };

  return (
    <div>
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-start mb-4" style={{ width: '100%' }}>
          <img src="/dashbaordimgnote.png" alt="Dashboard Visual" style={{ maxWidth: 320, height: 100, objectFit: 'cover', borderRadius: 0, boxShadow: 'none', display: 'block', marginLeft: 0, marginTop: 0 }} />
          <button className="btn btn-outline-primary ms-3" onClick={handleSignOut} style={{ height: 40, alignSelf: 'flex-start' }}>
            Sign Out
          </button>
        </div>
        <div className="bg-white shadow rounded p-4 mb-4 border">
          <h2 className="h5 fw-semibold">
            Welcome, {user?.name || "User"} !
          </h2>
          <p className="text-secondary">Email: {user?.email}</p>
        </div>

        <button
          onClick={handleAddNoteClick}
          className="btn btn-primary mb-3"
        >
          Create Note
        </button>

        {showInput && (
          <div className="mb-3">
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Enter your note"
              value={noteInput}
              onChange={e => setNoteInput(e.target.value)}
              autoFocus
            />
            <button
              className="btn btn-primary me-2"
              onClick={handleSaveNote}
            >
              Save
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setShowInput(false)}
            >
              Cancel
            </button>
          </div>
        )}

        <h3 className="h6 fw-semibold mb-2">Notes</h3>
        {notes.map((note) => (
          <div
            key={note.id}
            className="d-flex justify-content-between align-items-center border rounded px-3 py-2 mb-2"
          >
            <span>{note.content}</span>
            <button
              onClick={() => handleDelete(note.id)}
              className="btn btn-link text-danger p-0"
              title="Delete"
            >
              <Trash size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;

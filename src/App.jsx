
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import NoteCard from "./components/NoteCard.jsx";
import NoteForm from "./components/NoteForm.jsx";
import { addNote, deleteNote, getNotes, updateNote } from "./notesService.js";
import "./styles.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadNotes = async () => {
    setLoading(true);
    try {
      const data = await getNotes();
      setNotes(
        data.sort(
          (a, b) =>
            (b.createdAt?.getTime?.() || 0) - (a.createdAt?.getTime?.() || 0)
        )
      );
      setError("");
    } catch (err) {
      setError("Unable to load notes right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleAdd = async (title, content) => {
    try {
      await addNote(title, content);
      await loadNotes();
      return true;
    } catch (err) {
      setError("Your note could not be saved.");
      return false;
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      await loadNotes();
    } catch (err) {
      setError("Your note could not be deleted.");
    }
  };

  const handleUpdate = async (id, title, content) => {
    try {
      await updateNote(id, title, content);
      await loadNotes();
      return true;
    } catch (err) {
      setError("Your note could not be updated.");
      return false;
    }
  };

  const filteredNotes = notes.filter((note) => {
    const query = search.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });

  return (
    <div className="app-shell">
      <Navbar />

      <main className="container">
        <section className="workspace-panel">
          <div className="workspace-header">
            <div>
              <p className="eyebrow">Workspace</p>
              <h1>Notes Overview</h1>
            </div>
            <div className="workspace-stats">
              <span>{notes.length} total</span>
              <span>{filteredNotes.length} shown</span>
            </div>
          </div>

          <div className="workspace-controls">
            <NoteForm onAdd={handleAdd} />
            <div className="search-panel">
              <input
                type="search"
                placeholder="Search notes"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {error && <div className="error-banner">{error}</div>}

          {loading ? (
            <div className="empty-state">Loading your notes...</div>
          ) : filteredNotes.length > 0 ? (
            <div className="notes-grid">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onDelete={handleDelete}
                  onUpdate={handleUpdate}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              {search
                ? "No notes match your search."
                : "No notes yet. Add your first one above."}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
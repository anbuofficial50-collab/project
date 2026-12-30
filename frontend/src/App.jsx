
import { useState } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Personal");
  const [search, setSearch] = useState("");

  const addNote = () => {
    if (!title.trim() || !description.trim()) {
      alert("Please enter title and description");
      return;
    }

    const newNote = {
      id: Date.now(),
      title,
      description,
      category,
      pinned: false,
      date: new Date().toLocaleDateString()
    };

    setNotes([...notes, newNote]);
    setTitle("");
    setDescription("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const togglePin = (id) => {
    setNotes(notes.map((note) =>
      note.id === id ? { ...note, pinned: !note.pinned } : note
    ));
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>📝 NoteFlow</h2>
        <p>My Workspace</p>
        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#create">Create Note</a>
          <a href="#notes">All Notes</a>
        </nav>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <h1>My Notes</h1>
            <p>Organize your thoughts and ideas</p>
          </div>
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </header>

        <section className="stats" id="dashboard">
          <div className="stat-card">
            <h3>Total Notes</h3>
            <h1>{notes.length}</h1>
          </div>
          <div className="stat-card">
            <h3>Pinned Notes</h3>
            <h1>{notes.filter((n) => n.pinned).length}</h1>
          </div>
        </section>

        <section className="create-section" id="create">
          <h2>Create New Note</h2>

          <input
            type="text"
            placeholder="Note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Write your note here..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Personal</option>
            <option>Work</option>
            <option>Study</option>
            <option>Important</option>
          </select>

          <button onClick={addNote}>+ Add Note</button>
        </section>

        <section className="notes-section" id="notes">
          <h2>All Notes</h2>

          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <div className="note-card" key={note.id}>
                <div className="note-heading">
                  <h3>{note.title}</h3>
                  <button onClick={() => togglePin(note.id)}>
                    {note.pinned ? "📌" : "Pin"}
                  </button>
                </div>

                <p>{note.description}</p>
                <span>{note.category}</span>
                <small>{note.date}</small>

                <button
                  className="delete-btn"
                  onClick={() => deleteNote(note.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          {filteredNotes.length === 0 && (
            <p className="empty-message">No notes found. Create your first note!</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

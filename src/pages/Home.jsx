import React, { useEffect, useState } from "react";
import NoteCard from "../components/NoteCard";
import FloatingButton from "../components/FloatingButton";

function Home() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetch("/api/notes")
      .then((res) => res.json())
      .then((data) => setNotes(data))
      .catch((err) => console.error("Failed to load notes", err));
  }, []);

  const handleDeleteNote = async (idToDelete) => {
    try {
      await fetch(`/api/notes/${idToDelete}`, { method: "DELETE" });
      setNotes(notes.filter((note) => note.id !== idToDelete));
    } catch (err) {
      console.error("Failed to delete note", err);
    }
  };

  return (
    <div className="bg-dark min-vh-100 text-white px-4 py-4">
      <div className="container">
        <h1 className="mb-4">Sticklet</h1>

        <div className="row">
          {notes.length === 0 ? (
            <p className="text-muted">No notes yet. Click + to add one!</p>
          ) : (
            notes.map((note) => (
              <div className="col-md-4 col-lg-3 mb-4" key={note.id}>
                <NoteCard note={note} handleDelete={handleDeleteNote} />
              </div>
            ))
          )}
        </div>
      </div>

      <FloatingButton />
    </div>
  );
}

export default Home;

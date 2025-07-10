import React, { useEffect, useState } from "react";
import NoteCard from "../components/NoteCard";
import FloatingButton from "../components/FloatingButton";

function Home() {
  // Initialize state for notes using data from localStorage
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    // Sync notes if localStorage changes from elsewhere
    const handleStorageChange = () => {
      const updatedNotes = JSON.parse(localStorage.getItem("notes")) || [];
      setNotes(updatedNotes);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Handle note deletion by ID
  const handleDeleteNote = (idToDelete) => {    
    const updatedNotes = notes.filter((note) => note.id !== idToDelete);  // Remove note with matching ID
    localStorage.setItem("notes", JSON.stringify(updatedNotes));          // Save updated list to localStorage
    setNotes(updatedNotes);                                               // Update local state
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

      {/* Add Note Button */}
      <FloatingButton />
    </div>
  );
}

export default Home;

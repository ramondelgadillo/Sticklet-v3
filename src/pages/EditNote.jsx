import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";  // For routing and getting the note ID from URL
import { FaArrowLeft } from "react-icons/fa";               // Back arrow icon

function EditNote() {
  const { id } = useParams();       // Get note ID from URL
  const navigate = useNavigate();   // For navigation after update/delete

  // State for note fields and metadata
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [noteIndex, setNoteIndex] = useState(null);
  const [color, setColor] = useState("#f5f5f5");

  // Load note on component mount
  useEffect(() => {
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    // Find index of the note to be edited
    const idx = notes.findIndex((n) => n.id === Number(id));
    if (idx !== -1) {
      const note = notes[idx];
      setTitle(note.title);
      setBody(note.body);
      setColor(note.color);
      setNoteIndex(idx);
    } else {
      navigate("/"); // If invalid ID, return to home
    }
  }, [id, navigate]);

  const handleUpdate = () => {
    if (!title.trim() || !body.trim()) return;

    const updatedNote = {
      id: Number(id),
      title,
      body,
      color,
      lastUpdated: new Date().toLocaleString(),
    };

    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes[noteIndex] = updatedNote;
    localStorage.setItem("notes", JSON.stringify(notes));
    navigate("/");
  };

  // Handle note deletion
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      const notes = JSON.parse(localStorage.getItem("notes")) || [];
      notes.splice(noteIndex, 1);
      localStorage.setItem("notes", JSON.stringify(notes));
      navigate("/");
    }
  };

  return (
    <div style={{ backgroundColor: "#212124" }} className="text-white min-vh-100 p-4">
      <div className="container" style={{ maxWidth: "700px" }}>
        {/* Back Button + Page Title */}
        <div className="d-flex align-items-center mb-4">
          <button
            onClick={() => navigate("/")}
            className="btn btn-light shadow me-3"
            style={{
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Go back"
          >
            <FaArrowLeft size={16} />
          </button>
          <h2 className="m-0" style={{ fontWeight: "500" }}>Edit Note</h2>
        </div>

        {/* Title */}
        <input
          type="text"
          className="form-control mb-3 border-0 bg-transparent text-white"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            fontSize: "1.75rem",
            fontWeight: "500",
            borderBottom: "1px solid #444",
            borderRadius: "0",
          }}
        />

        {/* Body */}
        <textarea
          className="form-control mb-3 border-0 bg-transparent text-white"
          placeholder="Write your note here..."
          rows="10"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{
            fontSize: "1.05rem",
            fontWeight: "400",
            resize: "none",
            borderRadius: "0",
            borderBottom: "1px solid #444",
          }}
        ></textarea>

        {/* Button Row */}
        <div className="d-flex justify-content-between mt-4">
          <button
            onClick={handleUpdate}
            className="btn btn-outline-light"
            style={{ borderRadius: "20px", padding: "6px 18px" }}
          >
            Update
          </button>

          <button
            onClick={handleDelete}
            className="btn btn-outline-danger"
            style={{ borderRadius: "20px", padding: "6px 18px" }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditNote;

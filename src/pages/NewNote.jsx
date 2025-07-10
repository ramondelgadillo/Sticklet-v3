import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // For redirecting after saving
import { getRandomColor } from "../utils";      // Utility function for assigning note color
import { FaArrowLeft } from "react-icons/fa";   // Left arrow icon for back button

function NewNote() {
  // State to hold input data
  const [title, setTitle] = useState(""); // Title input
  const [body, setBody] = useState("");   // Body text
  const navigate = useNavigate();         // Hook for navigation

  const handleSave = () => {
    // Prevent saving if fields are empty or just whitespace
    if (!title.trim() || !body.trim()) return;

    // Create new note object
    const newNote = {
      id: Date.now(),                              // Use timestamp as unique ID
      title,
      body,
      color: getRandomColor(),                    // Assign a random pastel color
      lastUpdated: new Date().toLocaleString(),   // Timestamp for display
    };

    // Get existing notes from localStorage
    const existingNotes = JSON.parse(localStorage.getItem("notes")) || [];
    // Add new note to the beginning
    const updatedNotes = [newNote, ...existingNotes];
    // Save back to localStorage
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
    // Navigate back to home
    navigate("/");
  };

  return (
    <div style={{ backgroundColor: "#212124" }} className="text-white min-vh-100 p-4">
      <div className="container" style={{ maxWidth: "700px" }}>
        {/* Back Button + Page Title Row */}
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
          <h2 className="m-0" style={{ fontWeight: "500" }}>New Note</h2>
        </div>

        {/* Title Input */}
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

        {/* Body Textarea */}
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

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="btn btn-outline-light"
          style={{ borderRadius: "20px", padding: "6px 18px" }}
        >
          Save
        </button>
      </div>
    </div>
  );
}

export default NewNote;

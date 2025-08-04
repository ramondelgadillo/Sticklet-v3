import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRandomColor } from "../utils";
import { FaArrowLeft } from "react-icons/fa";

function NewNote() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  const handleSave = async () => {
    if (!title.trim() || !body.trim()) return;

    const newNote = {
      title,
      body,
      color: getRandomColor(),
    };

    try {
      await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newNote),
      });
      navigate("/");
    } catch (err) {
      console.error("Failed to save note", err);
    }
  };

  return (
    <div style={{ backgroundColor: "#212124" }} className="text-white min-vh-100 p-4">
      <div className="container" style={{ maxWidth: "700px" }}>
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

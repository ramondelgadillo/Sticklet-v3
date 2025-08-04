import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [color, setColor] = useState("#f5f5f5");

  useEffect(() => {
    fetch(`/api/notes/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTitle(data.title);
        setBody(data.body);
        setColor(data.color || "#f5f5f5");
      })
      .catch(() => navigate("/")); // Redirect if not found
  }, [id, navigate]);

  const handleUpdate = async () => {
    if (!title.trim() || !body.trim()) return;

    try {
      await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body, color }),
      });
      navigate("/");
    } catch (err) {
      console.error("Failed to update note", err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await fetch(`/api/notes/${id}`, { method: "DELETE" });
      navigate("/");
    } catch (err) {
      console.error("Failed to delete note", err);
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
          <h2 className="m-0" style={{ fontWeight: "500" }}>Edit Note</h2>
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

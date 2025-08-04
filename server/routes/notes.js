const express = require("express");
const router = express.Router();
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Initialize and connect to SQLite database (notes.db in server folder)
const dbPath = path.resolve(__dirname, "../notes.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to SQLite database");

    // Add created_at column if it doesn't exist (non-destructive schema change)
    db.get("PRAGMA table_info(notes)", (err, columns) => {
      if (err) return console.error("Error checking table schema:", err.message);

      db.all("PRAGMA table_info(notes)", (err, rows) => {
        if (!rows.some(col => col.name === "created_at")) {
          db.run("ALTER TABLE notes ADD COLUMN created_at TEXT", (err) => {
            if (err) console.error("Error adding created_at column:", err.message);
            else console.log("Added created_at column to notes table");
          });
        }
      });
    });
  }
});

// GET all notes, sorted by most recent creation time
router.get("/", (req, res) => {
  db.all("SELECT * FROM notes ORDER BY datetime(created_at) DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET a note by id
router.get("/:id", (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM notes WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row);
  });
});

// POST create a new note
router.post("/", (req, res) => {
  const { title, body, color } = req.body;
  const now = new Date().toISOString();
  db.run(
    "INSERT INTO notes (title, body, color, updated_at, created_at) VALUES (?, ?, ?, ?, ?)",
    [title, body, color, now, now],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID });
    }
  );
});

// PUT update an existing note
router.put("/:id", (req, res) => {
  const id = req.params.id;
  const { title, body, color } = req.body;
  const updated_at = new Date().toISOString();
  db.run(
    "UPDATE notes SET title = ?, body = ?, color = ?, updated_at = ? WHERE id = ?",
    [title, body, color, updated_at, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Note updated", changes: this.changes });
    }
  );
});

// DELETE a note
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM notes WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Note deleted", changes: this.changes });
  });
});

module.exports = router;

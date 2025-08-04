# 🗒️ Sticklet v3

A sleek, desktop-focused sticky notes app inspired by Apple Notes in dark mode.  
Now upgraded with full-stack capabilities using SQLite and Express.js for persistent storage.

---

## ✨ Features

- Create, read, update, and delete sticky notes (CRUD)
- Title and body fields for each note
- Random pastel colors assigned to each note for a sticky-note aesthetic
- Home screen displays notes in a responsive grid layout
- Notes are stored in a SQLite database via an Express.js backend
- RESTful API used for communication between frontend and backend
- Floating circular "+" button to add a new note
- Edit (pen icon) and delete (trash icon) buttons on each note card
- Dark mode UI inspired by Apple Notes
- Responsive and accessible UI optimized for desktop users

---

## 🧰 Tech Stack

### Frontend:
- React (Vite)
- React Router
- Bootstrap 5
- React Icons
- Google Fonts (Roboto)
- Custom CSS for dark mode and styling

### Backend:
- Node.js
- Express.js
- SQLite3

---

## 📁 Folder Structure


Sticklet/
├── client/ # Frontend React app
│ ├── src/
│ │ ├── components/ # Reusable UI components
│ │ ├── pages/ # Page views (Home, EditNote, NewNote)
│ │ ├── App.jsx
│ │ ├── utils.js # Utility functions
│ │ └── ...
│ └── ...
├── server/ # Backend Express API
│ ├── db/ # SQLite database file
│ ├── index.js # Entry point for the API
│ ├── routes/notes.js # API routes for CRUD operations
│ └── ...
└── README.md

---

## Screenshots

![Main Screen](images/StickletHomePage.png)  

![Editing a Note](images/StickletNewNote.png)  


## 🚀 Getting Started

### Prerequisites:
- Node.js installed
- SQLite3 installed and accessible from your terminal

### 1. Clone the repo

```bash
git clone https://github.com/your-username/sticklet.git
cd sticklet

Start the backend

cd server
npm install
node index.js


Start the frontend

cd ../client
npm install
npm run dev


📚 API Endpoints

    GET /api/notes – Retrieve all notes

    GET /api/notes/:id – Retrieve a single note by ID

    POST /api/notes – Create a new note

    PUT /api/notes/:id – Update a note

    DELETE /api/notes/:id – Delete a note

📝 Design Overview

    Dark mode: Inspired by Apple Notes with a clean, modern feel

    Pastel colors: Random note background colors enhance visual organization

    Floating buttons: Easily accessible actions for note creation

    Minimalist inputs: Clean, borderless text fields focus on content

    RESTful backend: SQLite + Express ensures notes persist beyond browser sessions

🛠️ Future Improvements

    Sync notes across devices via backend or cloud service

    Search and filter notes by title or content

    Tagging or categorization of notes

    Rich text editing support

    Mobile-friendly responsive enhancements
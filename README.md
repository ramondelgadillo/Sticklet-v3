# 🗒️ Sticklet

A sleek, desktop-focused sticky notes app inspired by Apple Notes in dark mode.  
Built with React, React Router, Bootstrap, and `localStorage` for persistent note-taking without a backend.

---

## ✨ Features

- Create, read, update, and delete sticky notes  
- Title and body fields for each note  
- Random pastel colors on notes to mimic sticky note aesthetics  
- Home screen shows notes in a responsive grid layout  
- Notes persist in browser `localStorage` for offline access  
- Floating circular "+" button to add new notes  
- Each note card includes edit (pen icon) and delete (trash icon) buttons  
- Dark mode styling with very dark gray backgrounds and bright text  
- Clean inputs with no visible outlines or borders, matching Apple Notes style  
- Responsive and accessible UI optimized for desktop use  

---

## 🧰 Tech Stack

- React (Create React App)  
- React Router for SPA navigation  
- Bootstrap 5 for layout and components  
- React Icons for consistent iconography  
- Google Fonts (Roboto) for a modern, clean look  
- Browser `localStorage` API for client-side persistence  
- Custom CSS for dark mode and pastel styling  

---

## Screenshots

![Main Screen](images/StickletHomePage.png)  
*Main screen showing sticky notes layout*

![Editing a Note](images/StickletNewNote.png)  
*Editing interface with note input fields*

## 🚀 Getting Started

Clone the repo and run the app locally:

```bash
git clone https://github.com/your-username/sticklet.git
cd sticklet
npm install
npm start

This will launch the app in your browser at http://localhost:3000 with hot reload enabled.
🗂️ Project Structure

src/
├── components/
│   ├── FloatingButton.jsx    # Floating "+" button to add notes
│   ├── NoteCard.jsx          # Individual note cards with edit/delete
├── pages/
│   ├── Home.jsx              # Main screen displaying all notes
│   ├── NewNote.jsx           # New note creation form
│   ├── EditNote.jsx          # Edit existing notes form
├── utils.js                  # Helper functions (e.g., random pastel colors)
├── App.jsx                   # Main app with routing setup
├── index.css                 # Global dark mode and font styles
├── App.css                   # Additional app-specific styles
└── index.js                  # Entry point rendering App component

📝 How It Works

    Home Screen: Loads all notes from localStorage, displaying them in a grid with colored cards. Users can add new notes using the floating "+" button, edit existing notes via a pen icon, or delete notes via a trash icon on each card.

    New Note Page: Presents a minimalist form with no visible input borders for title and body. Upon saving, the note is saved with a random pastel color and timestamp, then stored in localStorage.

    Edit Note Page: Similar form pre-populated with the selected note’s data. Users can update or delete the note. Navigation back to home is facilitated by a circular back button with a left arrow.

🎨 Design Choices

    Dark mode: Very dark gray backgrounds (#161618 / #212124) reduce eye strain and create a sleek modern feel.

    Pastel note colors: Random soft colors simulate real sticky notes and add visual interest without overwhelming the user.

    Roboto font: Matches Apple Notes’ clean typography for professional appearance and readability.

    Borderless inputs: Mimic Apple Notes’ minimal input style focusing on content, not form controls.

    Floating buttons: Circular, consistent buttons provide clear, accessible UI for primary actions (add, edit, delete).

🛠️ Future Improvements

    Sync notes across devices via backend or cloud service

    Search and filter notes by title or content

    Tagging or categorization of notes

    Rich text editing support

    Mobile-friendly responsive enhancements
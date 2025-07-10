import React from "react";
import { Routes, Route } from "react-router-dom";     // For routing between pages
import Home from "./pages/Home";                      // Main notes list page
import NewNote from "./pages/NewNote";                // Page for creating a new note
import EditNote from "./pages/EditNote";              // Page for editing an existing note
import "./App.css";                                   // Custom styles for the app

function App() {
  return (
    // Define routes for the app pages
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/new" element={<NewNote />} />
      <Route path="/edit/:id" element={<EditNote />} /> {/* Edit route */}
    </Routes>
  );
}

export default App;



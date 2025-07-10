import React from "react";
import { useNavigate } from "react-router-dom"; // Allows navigation to /new route

function FloatingButton() {
  const navigate = useNavigate(); // React Router hook for programmatic route changes

  const handleClick = () => {
    // Navigate to the "new note" page
    navigate("/new");
  };

  return (
    <button
      onClick={handleClick} // When clicked, go to /new
      className="btn btn-light rounded-circle shadow" // Bootstrap button styles
      style={{
        position: "fixed", // Fixed position at bottom-right
        bottom: "30px",
        right: "30px",
        width: "56px", // Circle size
        height: "56px",
        fontSize: "28px", // Big plus sign
        fontWeight: "bold",
        lineHeight: "0",
        padding: "0",
        zIndex: 1000,           // Ensure it's above other elements
      }}
      aria-label="Add new note"
    >
      +
    </button>
  );
}

export default FloatingButton;

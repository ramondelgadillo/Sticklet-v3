
// Utility function to generate a random pastel-like color for note background
export function getRandomColor() {
  const colors = [
    "#FFCC80", // light orange
    "#FFAB91", // light red
    "#E6EE9B", // light yellow-green
    "#80DEEA", // light blue
    "#F48FB1", // light pink
    "#80CBC4", // teal
    "#7634d8", // purple
  ];
  // Randomly select a color from the array
  return colors[Math.floor(Math.random() * colors.length)];
}

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const notesRouter = require("./routes/notes");  // Correct import of notes route

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/notes", notesRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

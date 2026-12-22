const express = require("express");
const cors = require("cors");
const db = require("./database");

// Initialize Express
const app = express();
const PORT = process.env.PORT || 3000;

// Configure middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "Memory Game API is running" });
});

// Retrieve all cards
app.get("/cards", (req, res) => {
  try {
    const cards = db
      .prepare("SELECT id, name, image_url FROM cards ORDER BY id")
      .all();

    res.status(200).json(cards);
  } catch (error) {
    console.error("Error retrieving cards:", error);

    res.status(500).json({
      error: "Failed to retrieve cards",
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Memory Game API is running on port ${PORT}`);
});

const { DatabaseSync } = require("node:sqlite");
const path = require("node:path");

// Initialize the database
const db = new DatabaseSync(path.join(__dirname, "memory-game.db"));

// Create the cards table
db.exec(`
    CREATE TABLE IF NOT EXISTS cards (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        image_url TEXT NOT NULL
    );
`);

// Define the initial card data
const cardData = [
  { name: "Golden Snitch", image_url: "images/winged-ball.svg" },
  { name: "Sorting Hat", image_url: "images/hat.svg" },
  { name: "Magic Wand", image_url: "images/wand.svg" },
  { name: "Owl", image_url: "images/owl.svg" },
  { name: "Glasses", image_url: "images/glasses.svg" },
  { name: "Potion", image_url: "images/potion.svg" },
];

// Prepare the insert statement
const insertCard = db.prepare(`
    INSERT INTO cards (name, image_url)
    VALUES (?, ?)
    ON CONFLICT(name) DO UPDATE SET
        image_url = excluded.image_url
`);

// Insert cards into the database
for (const card of cardData) {
  insertCard.run(card.name, card.image_url);
}

// Export the database connection
module.exports = db;

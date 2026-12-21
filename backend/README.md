
# Potter Heads Memory Game (Backend)

The backend stores memory cards in a SQLite database and provides
card data to the frontend through a REST API.

## Technologies

- Node.js 24
- Express.js
- SQLite (built-in `node:sqlite` module)
- CORS

## Getting Started

Make sure Node.js 24 is installed.

From the project root, run:

```bash
cd backend
npm ci
npm start
```

The server runs at `http://localhost:3000` by default.

The database and initial card data are created automatically
when the server starts.

To stop the server, press `Ctrl+C` in the terminal.

## API Endpoints

| Method | Endpoint   | Description                    |
| ------ | ---------- | ------------------------------ |
| GET    | `/`      | Check if the server is running |
| GET    | `/cards` | Get all six unique cards       |

### Example Response

`GET /cards` returns an array of card objects:

```json
[
  {
    "id": 1,
    "name": "Golden Snitch",
    "image_url": "images/snitch.svg"
  }
]
```

### Status Codes

| Code | Description              |
| ---- | ------------------------ |
| 200  | Successful request       |
| 500  | Failed to retrieve cards |

## Database

The SQLite database contains a table named `cards`.

| Column        | Type    | Description         |
| ------------- | ------- | ------------------- |
| `id`        | INTEGER | Primary key         |
| `name`      | TEXT    | Unique card name    |
| `image_url` | TEXT    | Relative image path |

The `memory-game.db` file is generated automatically and
excluded from Git.

Duplicate card names are prevented. Existing records are not
automatically updated when the initial card data changes.

## Frontend Integration

Start the backend before running the frontend.

The frontend fetches card data from:

`http://localhost:3000/cards`

- Duplicate and shuffle the six unique cards to create 12 cards.
- Use the card ID to identify matching pairs.
- Load images using the relative paths returned by the API.

CORS is enabled to allow requests from a separate frontend origin.

## Testing and Current Status

Both API endpoints have been tested locally using Postman.

Remaining work:

- Update card names and image paths with the final SVG images.
- Integrate the API with the frontend.
- Test error handling.

Player names, difficulty levels and the leaderboard are planned
for later development.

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
    "image_url": "images/winged-ball.svg"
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

The database uses an UPSERT statement to insert new cards
and update existing image paths while preserving card IDs
and preventing duplicate card names.

## Card Images

The six cards used in the MVP are:

| Card          | Image Path                 |
| ------------- | -------------------------- |
| Golden Snitch | `images/winged-ball.svg` |
| Sorting Hat   | `images/hat.svg`         |
| Magic Wand    | `images/wand.svg`        |
| Owl           | `images/owl.svg`         |
| Glasses       | `images/glasses.svg`     |
| Potion        | `images/potion.svg`      |

The SVG images are stored in the `frontend/images` directory
on the CSS development branch.

## Frontend Integration

The frontend can fetch card data from either the local
or deployed API.

Local API:

`http://localhost:3000/cards`

Deployed API:

`https://potter-heads-memory-game-api.onrender.com/cards`

- Duplicate and shuffle the six unique cards to create 12 cards.
- Use the card ID to identify matching pairs.
- Load images using the relative paths returned by the API.

CORS is enabled to allow requests from a separate frontend origin.

## Deployment

The backend is hosted on Render using the `feature/backend-api`
branch.

Deployment configuration:

- Runtime: Node.js 24
- Root directory: `backend`
- Build command: `npm ci`
- Start command: `npm start`

The free hosting service may take some time to respond
after a period of inactivity.

## Testing and Current Status

Completed:

- SQLite database setup and card data initialization.
- REST API implementation.
- Local API testing using Postman.
- Initial backend deployment on Render.
- Updated image paths to match the SVG filenames.
- Verified database updates and duplicate prevention.
- Verified that existing card IDs are preserved.

Remaining work:

- Redeploy the backend with the updated card data.
- Integrate the API with the frontend.
- Test error handling.

Player names, difficulty levels and the leaderboard are planned
for later development.

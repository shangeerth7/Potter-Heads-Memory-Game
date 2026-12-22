# Memory Game — SPEC (MVP)

## 1. Goal
A Harry Potter–themed browser memory game. The player flips cards to find
matching pairs and wins when all pairs are found.

## 2. Size
- 12 cards = 6 pairs, in a 4 × 3 grid.

## 3. Layout
- Top: title
- Stats (`.game-info`): "Reveals" counter and timer
- Middle: card grid (`#game-board`)
- Bottom (`.game-controls`): "Start Game" and "Restart Game" buttons
- Win message (hidden until the player wins)

## 4. Content
- Card back: ⚡ image (`card-back.svg`), the same on every card
- Card front: one SVG image per pair, from the API

## 5. Rules
- Cards are locked until "Start Game" is pressed.
- The timer starts on the first card reveal and stops on win.
- A click turns a card over, with a 0.6 s flip animation.
- Max 2 cards face up at a time.
- Mismatch: both cards flip back after 0.6 s. Clicks are ignored during this delay.
- Match: both cards disappear but keep their space in the grid, and no longer respond to clicks.
- 1 reveal = one card turned face up (not a click).
- All pairs matched = win message. "Restart Game" resets everything.

## 6. Names shared by HTML, CSS and JS
| What | Name |
|------|------|
| Board | `id="game-board"` |
| Stats area / Buttons area | `class="game-info"`, `class="game-controls"` |
| Start / Restart | `id="start-button"`, `id="restart-button"` |
| Reveals / Timer | `id="counter"` (label "Reveals"), `id="timer"` (format `00:00`) |
| Win message | `id="win-message"` |
| Card | `class="card"` |
| Hidden side ⚡ / Picture side | `class="card-back"`, `class="card-front"` |
| Pair | `data-pair` = the card's `id` from the API |

Card structure (created by JS): `button.card > span.card-back + span.card-front > img`

### States: JS adds, CSS styles
| State | When JS sets it | What CSS shows |
|------|------|------|
| `.card.flipped` | on click; removed after a mismatch | the card turns to show `.card-front` (0.6 s) |
| `.card.matched` | when a pair matches (keeps `.flipped`) | `visibility: hidden`, the grid does not shift |
| `.card:disabled` | before "Start Game" | optional dimmed look |
| `#win-message` without `hidden` | on win | the win message |

## 7. Data
- Database table `cards`: `id`, `name`, `image_url`
- API: `GET https://potter-heads-memory-game-api.onrender.com/cards` returns the 6 unique cards as JSON.
- The frontend fetches them, doubles them and shuffles them. Matching uses the card `id`.
- Images live in `frontend/images/`. File names: lowercase, no spaces (e.g. `owl.svg`), and they must match `image_url` exactly.
- - Final 6 cards (MVP): winged-ball.svg, hat.svg, wand.svg, glasses.svg, owl.svg, potion.svg. Each is used twice = 12 cards.
- Card back: card-back.svg (keep it small, under 100 KB, as it shows on every card).

## 8. Done when
- [ ] 12 shuffled cards show, fetched from the API
- [ ] Flip on click, animated
- [ ] Never more than 2 cards face up
- [ ] Match disappears; mismatch flips back after 0.6 s
- [ ] Reveals counts face-up cards; timer runs from the first reveal to win
- [ ] Win message shows; Restart works
- [ ] No console errors; deployed live with a QR code
- [ ] Presentation: show the Trello board, demo the live game, explain each member's contribution

## After MVP (our 3 own features)
1. Levels (12 / 16 / 20 cards)
2. Player name
3. Leaderboard: top 10 (fewest reveals, then shortest time)
# Memory Game — SPEC (MVP)

## 1. Goal
A Harry Potter–themed browser memory game. The player flips cards to find
matching pairs and wins when all pairs are found.

## 2. Size
- 12 cards = 6 pairs, in a 4 × 3 grid.

## 3. Layout
- Top: title
- Stats: moves counter, timer
- Buttons: "Start Game", "Restart Game"
- Middle: card grid
- Win message (hidden until the player wins)

## 4. Content
- Card back: ⚡ (same on every card)
- Card front: one symbol per pair, from the data

## 5. Rules
- Cards are locked until "Start Game" is pressed.
- The timer starts on "Start Game" and stops on win.
- A click turns a card over, with a flip animation.
- Max 2 cards face up at a time.
- Mismatch: both flip back after ___ seconds.
- Match: both cards disappear.
- 1 move = one card turned face up (a reveal, not a click).
- All cards gone = win message. "Restart Game" resets everything.

## 6. Names shared by HTML, CSS and JS
| What | Name |
|------|------|
| Board | `id="board"` |
| Start / Restart | `id="start-button"`, `id="restart-button"` |
| Moves / Timer | `id="counter"`, `id="timer"` |
| Win message | `id="win-message"` |
| Card | `class="card"` |
| Hidden side ⚡ / Picture side | `class="card-back"`, `class="card-front"` |
| Turned over / Matched | `class="flipped"`, `class="matched"` |
| Pair name | `data-___` (pick one) |

## 7. Data
- Database table `cards`: id, name, symbol
- `GET /cards` returns the 6 unique cards as JSON.
- The frontend fetches them, doubles them and shuffles them.

## 8. Done when
- [ ] 12 shuffled cards show, fetched from the API
- [ ] Flip on click, animated
- [ ] Never more than 2 cards face up
- [ ] Match disappears; mismatch flips back after ___ s
- [ ] Moves counts reveals; timer runs from Start to win
- [ ] Win message shows; Restart works
- [ ] No console errors; deployed live with a QR code

## After MVP (our 3 own features)
1. Levels (12 / 16 / 20 cards)
2. Player name
3. Leaderboard: top 10 (fewest moves, then shortest time)
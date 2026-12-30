# Snake Game

A classic browser-based Snake game built with vanilla **HTML**, **CSS**, and **JavaScript**.

## Features

- Dynamic CSS Grid game board sized to the viewport
- Snake head styling with directional rounded corners and eyes
- Safe food spawning (only picks unoccupied cells)
- Wall and self-collision detection (allows safe tail-chasing when not eating)
- Score, persistent High Score (`localStorage`), and live `MM-SS` timer
- Start, Game Over, and Restart modal flow
- Per-tick input locking to prevent accidental 180° double-key reversals

## Controls

- **Move:** `Arrow Keys` or `W` `A` `S` `D`

## How to Run

Open `index.html` directly in any web browser (or use Live Server in VS Code).

## Files

| File | Description |
| --- | --- |
| `index.html` | Page layout, score/timer bar, modals, and `snake.png` favicon |
| `style.css` | Dark theme, grid board, snake head/body, food, and modal styles |
| `script1.js` | Active game logic loaded by `index.html` |
| `script.js` | Earlier draft/practice version |
| `snake.png` | Favicon image |

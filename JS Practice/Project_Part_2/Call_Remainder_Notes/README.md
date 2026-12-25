# Call Remainder Notes

A lightweight vanilla HTML, CSS, and JavaScript web app for managing call reminders in an interactive 3-card stacked UI with priority filtering and `localStorage` persistence.

## Features

- **Stacked Card Deck:** Displays up to 3 layered cards at a time with responsive mobile support.
- **Add Call Modal:** Open with the `+` button and close with `Close` or the `Escape` key.
- **Form Validation:** Validates non-empty fields (`name`, `hometown`, `purpose`), selected priority category, and `http`/`https` image URLs.
- **Circular Stack Navigation:** Cycle through cards continuously using the `↑` and `↓` buttons.
- **Priority Filtering:** Filter reminders by category (`emergency`, `important`, `urgent`, `no-rush`) using the color-coded dots on the right; click the active dot again to show all reminders.
- **LocalStorage Persistence:** Saves new reminders under the `"tasks"` key (newest first) and restores them on page reload.

## Project Structure

- `index.html` — Workspace layout, card stack container, priority filter dots, and new-call modal form.
- `style.css` — Card stack layering, priority color variables, dark modal styling, and responsive rules.
- `script.js` — Modal handling, form validation, dynamic card rendering, stack navigation, filtering, and `localStorage` integration.
- `tasks.txt` — Step-by-step implementation checklist.

## Getting Started

1. Open `index.html` directly in your browser (or via a local dev server like VS Code Live Server).
2. Click `+` to add a new call reminder.
3. Use `↑` / `↓` to cycle through cards and the colored dots on the right to filter by priority.

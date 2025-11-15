# Todo List - Ayu Silvia

Simple brutalist to-do web app with date input, filtering, delete, clear, validation, mobile responsiveness, and local storage persistence.

## Features
- Add a todo with text and due date
- Display the to-do list with date
- Filter by range (All, Today, Upcoming, Past) and search by text
- Delete individual items and clear all
- Inline validation for required fields
- Persistent storage using `localStorage`
- Single CSS and single JS for the entire project
- Responsive design for mobile devices

## Project Structure
- `index.html` — app markup and accessible hooks
- `css/style.css` — brutalist theme and responsive styles
- `js/script.js` — app logic, events, filtering, validation, persistence

## Getting Started
1. Open `index.html` in a modern web browser.
2. Enter a todo and due date, then click "Add Todo".
3. Use the filter dropdown and search field to refine results.
4. Click "Delete" on an item to remove it or "Clear All Todos" to reset.

## Notes
- Data is stored in your browser `localStorage` under the key `todos`.
- Accent color can be adjusted via `css/style.css` at the `:root --accent` variable.

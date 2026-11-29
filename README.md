# Draw Randomizer

A browser-based tournament drawing tool that randomly selects participants one at a time using an interactive fortune-cylinder interface. Participants are organized into rounds, with draw history tracked throughout the tournament.

## Features

- **Tournament Setup** — Create a tournament with a custom name.
- **Participant Management** — Add or remove participants manually.
- **Bulk Import** — Import participant lists from CSV or Excel (`.xlsx`) files.
- **Duplicate Detection** — Prevent duplicate participant names and identify duplicates during imports.
- **Random Draw System** — Select participants one at a time through an animated fortune-cylinder interface.
- **Interactive Reveal** — Draw a slip and reveal the selected participant's name.
- **Round-Based Draws** — Automatically begin a new round when all eligible participants have been drawn.
- **Participant Status** — Track participants as Active, Drawn, or Disqualified.
- **Disqualification** — Permanently exclude participants from future rounds.
- **Draw History** — View completed draws, organized by round and in selection order.
- **Tournament Reset** — Clear the draw history and return drawn participants to the active state.
- **Responsive Interface** — Adapted for desktop and mobile devices.
- **Built-in User Manual** — Instructions for setup, drawing, rounds, history, and mobile controls.

## How It Works

1. Enter a tournament name.
2. Add participants manually or import them from a CSV/Excel file.
3. Start the tournament once at least two participants have been added.
4. Double-click the fortune cylinder on desktop, or double-tap it on mobile.
5. Wait for the drawing animation, then click or tap the emerging slip to reveal the selected participant.
6. Continue until the current round is complete.

When a round ends, eligible participants become active again for the next round. Disqualified participants remain excluded.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- SheetJS — CSV and Excel file importing

## Project Structure

```text
draw-randomizer/
├── assets/
│   ├── dragon-slip-divider.png
│   ├── dragon-slip-head.png
│   ├── dragon-slip-nameplate.png
│   ├── dragon-slip-wood.png
│   └── fortune-cylinder.png
├── index.html
├── script.js
├── style.css
└── .gitignore
```

## Running Application

The application runs in the browser without a dedicated backend. The CSV/Excel import feature uses the SheetJS library loaded from a CDN, so an internet connection is required for that functionality.

Live Demo: Draw Randomizer https://rohitkewatgt.github.io/draw-randomizer/

## Project Purpose

Draw Randomizer was developed to make participant selection for tournaments and group activities more engaging. Instead of relying on a plain random-name generator, it uses a visual drawing experience with animated reveals, round management, participant tracking, and draw history.

## Developer

**Rohit Kewat**

GitHub: Rohitkewatgt https://github.com/Rohitkewatgt

LinkedIn: Rohit Kewat https://www.linkedin.com/in/rohit-kewat-731395340

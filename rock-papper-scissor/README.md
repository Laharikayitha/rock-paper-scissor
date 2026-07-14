# Nutri Delight Virtual Rock Paper Scissors

A camera-based Rock Paper Scissors game where you play against **Buddy**, a virtual mascot. Your moves are detected in real time from your webcam using [MediaPipe](https://developers.google.com/mediapipe) hand-gesture recognition — no manual button input during gameplay.

## Features

- Live webcam preview with front-facing camera support
- Real-time gesture detection (rock, paper, scissors) via MediaPipe `GestureRecognizer`
- First-to-2 match scoring with countdown and move reveal
- Optional voice start on supported browsers (Web Speech API)
- Local-only processing — no frames uploaded, recorded, or stored
- Responsive UI built with React, TypeScript, and Tailwind CSS

## How to Play

1. Open the app and click **Start Game** on the welcome screen.
2. Allow camera access when prompted.
3. Hold your hand clearly in the frame until the app detects it.
4. Click **Start Game** again (or say *"Start the game"*, *"Start game"*, or *"Let's play"* if voice is supported).
5. When the countdown ends, hold your gesture:
   - **Rock** — closed fist
   - **Paper** — open palm
   - **Scissors** — index and middle fingers extended (victory sign)
6. Your detected move is captured automatically and compared against Buddy's move.
7. First player to win 2 rounds wins the match.

## Getting Started

### Prerequisites

- Node.js 18+
- A device with a webcam
- A modern browser (Chrome, Edge, Firefox, or Safari)

### Install and run

```bash
cd rock-papper-scissor
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Other scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run Oxlint |
| `npx vitest run` | Run unit tests |

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS |
| Computer vision | `@mediapipe/tasks-vision` |
| State | Typed `useReducer` game flow |
| Voice | Web Speech API (optional) |
| Testing | Vitest |

## Architecture

```
Camera feed (<video>)
  → MediaPipe GestureRecognizer (VIDEO mode)
  → Confidence filter
  → Gesture mapping (Closed_Fist / Open_Palm / Victory)
  → Stability buffer (temporal smoothing)
  → Game capture on countdown end
```

### Gesture mapping

| MediaPipe label | Game move |
|-----------------|-----------|
| `Closed_Fist` | Rock |
| `Open_Palm` | Paper |
| `Victory` | Scissors |

### Key modules

```
src/
  camera/          CameraManager, useCamera
  gesture/         GestureRecognizerService, useGestureDetection, gestureMapping
  game/            gameReducer, gameEngine, gameConfig
  screens/         WelcomeScreen, GameScreen, win screens
  components/      CameraView, CountdownOverlay, MoveReveal, DetectionPrompt
```

## Browser notes

- **HTTPS or localhost** is required for camera access.
- **Safari / iOS**: Camera gameplay is supported; manual **Start Game** is always available.
- **Voice start**: Feature-detected; unsupported browsers hide broken listening UI.
- Use good lighting and keep one hand clearly visible for reliable detection.

## Privacy

All gesture recognition runs locally in the browser. Camera frames are not uploaded, recorded, or persisted.

## Project docs

Additional design and product context:

- [`prd.md`](./prd.md) — product requirements
- [`design.md`](./design.md) — UI and UX guidelines
- [`techstack.md`](./techstack.md) — technical architecture details

## License

Private project.

<div align="center">

# 🎭 CM Emotional Canvas

### Conference Projection System — 2026 Edition

<br />

A dynamic, real-time projection system that transforms event photos into an immersive visual experience.
Designed for conferences, meetups, and live events.

<br />

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP_3-Animation_Engine-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![CSS Grid](https://img.shields.io/badge/CSS_Grid-Layout-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)

<br />

![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![Status](https://img.shields.io/badge/status-production--ready-brightgreen?style=flat-square)
![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-orange?style=flat-square)

</div>

---

## 📸 Display Modes

The application alternates seamlessly between two distinct visualizations:

<table>
  <tr>
    <td align="center" width="50%">
      <h3>🖼️ Hero Mode</h3>
      <p>A single, full-screen impactful image with cinematic framing, radial gradient background, and a smooth scale-in entrance animation.</p>
    </td>
    <td align="center" width="50%">
      <h3>🧩 Mosaic Mode</h3>
      <p>A dynamic masonry grid showcasing multiple photos at once, with randomized tile sizes and staggered 3D entrance animations.</p>
    </td>
  </tr>
</table>

---

## ✨ Features

| Feature | Description |
|---|---|
| **Dual Display Modes** | Seamlessly transitions between Hero (single image) and Mosaic (grid) views |
| **Live Photo Feed** | Prioritizes recently taken photos to reflect the event's current atmosphere |
| **Dynamic Masonry Layout** | CSS Grid–based auto-flowing masonry with randomized tile sizes |
| **Fluid Animations** | GSAP 3–powered transitions with blur, scale, and 3D rotation effects |
| **Async Image Fetching** | Polls the backend every 30 seconds without blocking on-screen animations |
| **Smart Preloading** | Background image preloading ensures glitch-free, instant transitions |
| **Responsive Design** | Optimized layouts for both large projection screens and mobile devices |
| **Zero Build Step** | No bundler, no transpiler — runs directly from source in any browser |

---

## 🏗️ Architecture

```
                    ┌──────────────────────────────────────┐
                    │              index.html              │
                    │         (Entry point / CDN)          │
                    └──────────────┬───────────────────────┘
                                   │
                    ┌──────────────▼───────────────────────┐
                    │             app.js                    │
                    │  • State management (IMAGES_DB)       │
                    │  • Fetch loop (30s interval)          │
                    │  • Projector loop (Hero vs Mosaic)    │
                    └──────┬──────────────────┬────────────┘
                           │                  │
              ┌────────────▼─────┐   ┌────────▼───────────┐
              │    engine.js     │   │    masonry.js       │
              │  • preload()     │   │  • render()         │
              │  • transitionTo()│   │  • getRandomSize()  │
              │  • Blur/fade FX  │   │  • Staggered anim   │
              └──────────────────┘   └────────────────────┘
                           │                  │
                    ┌──────▼──────────────────▼────────────┐
                    │           GSAP 3 (CDN)               │
                    │     Animation Engine (external)       │
                    └─────────────────────────────────────-─┘
```

### Module Overview

| Module | Role | Key Exports |
|---|---|---|
| **`src/app.js`** | Entry point & orchestrator | `IMAGES_DB`, `fetchImages()`, `startProjector()` |
| **`src/engine.js`** | Animation core | `Engine.preload()`, `Engine.transitionTo()` |
| **`src/masonry.js`** | Mosaic grid renderer | `MasonryModule.render()`, `MasonryModule.getRandomSize()` |
| **`assets/styles/main.css`** | All visual styles | Masonry grid, Hero layout, responsive breakpoints |
| **`data/images.json`** | Local demo data | Mock API response for development |

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Any local HTTP server

### Installation

```bash
# 1. Clone the repository
git clone git@github.com:salvatore-esposito-green/CM-Emotional-Canvas.git
cd cm-emotional-canvas

# 2. Start a local server (pick one)
npx serve .                  # Node.js
python3 -m http.server 8000  # Python
php -S localhost:8000         # PHP
```

Or use the **Live Server** extension in VS Code — right-click `index.html` and select *"Open with Live Server"*.

### Connecting to a Live Backend

By default, the app loads images from the local `data/images.json` file. To connect to a live event backend:

```javascript
// src/app.js — line 5
const ENDPOINT = 'https://your-backend.com/api/images';
```

---

## ⚙️ Configuration

All timing and behavior parameters are exposed as constants at the top of each file:

```javascript
// src/engine.js
const TRANSITION_DURATION = 1.2;   // Fade in/out speed (seconds)
```

```javascript
// src/app.js
const ENDPOINT = './data/images.json';  // Data source URL

// Inside startProjector():
Math.random() > 0.3   // 70% Mosaic, 30% Hero
setTimeout(r, 15000)  // Mosaic display duration (ms)
setTimeout(r, 8000)   // Hero display duration (ms)
```

```javascript
// src/masonry.js
const recentCount = isMobile ? 2 : 4;  // Recent photos to prioritize
```

| Parameter | File | Default | Description |
|---|---|---|---|
| `TRANSITION_DURATION` | `engine.js` | `1.2` | Canvas fade transition speed (seconds) |
| `ENDPOINT` | `app.js` | `./data/images.json` | Image data source |
| Fetch interval | `app.js` | `30000` | How often to poll for new images (ms) |
| Mosaic duration | `app.js` | `15000` | Time a mosaic stays on screen (ms) |
| Hero duration | `app.js` | `8000` | Time a hero image stays on screen (ms) |
| Mode split | `app.js` | `0.3` | Probability threshold (Hero < 0.3, Mosaic >= 0.3) |
| Recent count | `masonry.js` | `4` / `2` | Latest photos to prioritize (desktop / mobile) |
| Stagger speed | `masonry.js` | `0.1` | Delay between tile animations (seconds) |

---

## 📡 API Contract

The endpoint must return a JSON object in this format:

```json
{
  "images": [
    { "url": "https://example.com/photo1.jpg" },
    { "url": "https://example.com/photo2.jpg" }
  ]
}
```

> **Note:** The order matters — the last items in the array are treated as the most recent photos and are prioritized in the Mosaic view.

---

## 📁 Project Structure

```
cm-emotional-canvas/
├── index.html                 # Main HTML — loads GSAP CDN + app scripts
├── src/
│   ├── app.js                 # Orchestrator: fetch loop + projector loop
│   ├── engine.js              # Animation core: preload + transition FX
│   └── masonry.js             # Mosaic renderer: grid + stagger animation
├── assets/
│   ├── styles/
│   │   └── main.css           # All styles: masonry grid, hero, responsive
│   └── images/
│       └── Logo AI Tech Week.png
├── data/
│   └── images.json            # Local mock data for development
└── README.md
```

---

## 🛠️ Tech Stack

<table>
  <tr>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="48" height="48" alt="JavaScript" />
      <br /><strong>JavaScript</strong>
      <br /><sub>ES6+ — Vanilla</sub>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="48" height="48" alt="CSS3" />
      <br /><strong>CSS Grid</strong>
      <br /><sub>Masonry Layout</sub>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" width="48" height="48" alt="HTML5" />
      <br /><strong>HTML5</strong>
      <br /><sub>Semantic Markup</sub>
    </td>
    <td align="center" width="120">
      <img src="https://greensock.com/uploads/monthly_2020_03/tweenmax.png.cf27916e926fbb328ff214f66b4c8429.png" width="48" height="48" alt="GSAP" />
      <br /><strong>GSAP 3</strong>
      <br /><sub>Animation Engine</sub>
    </td>
  </tr>
</table>

---

## 🔄 How It Works

```
App Start
  │
  ├──▶ fetchImages()  ───────────────────────────────────┐
  │     Polls ENDPOINT, updates IMAGES_DB                │
  │     Repeats every 30 seconds via setInterval         │
  │                                                      │
  └──▶ startProjector()  (starts after first fetch)      │
        │                                                │
        ├── Roll random mode ──┐                         │
        │                      │                         │
        │   [Mosaic 70%]       │   [Hero 30%]            │
        │   Pick 10 random     │   Pick 1 random         │
        │   ↓                  │   ↓                     │
        │   Engine.preload()   │   Engine.preload()      │
        │   ↓                  │   ↓                     │
        │   Engine.transitionTo()  Engine.transitionTo() │
        │   ↓                  │   ↓                     │
        │   MasonryModule      │   showHero()            │
        │   .render()          │                         │
        │   ↓                  │   ↓                     │
        │   Wait 15s           │   Wait 8s               │
        │                      │                         │
        └──────────────────────┘                         │
              ↑ loop forever                             │
              └──────────────────────────────────────────┘
```

---

## 📱 Responsive Breakpoints

| Viewport | Grid Columns | Tile Sizes | Recent Photos | Logo Position |
|---|---|---|---|---|
| **Desktop** (> 768px) | `auto-fill, minmax(12vw, 1fr)` | All spans active | 4 | Bottom-left |
| **Mobile** (≤ 768px) | `2 columns` | `span-h` / `span-big` → single column | 2 | Bottom-center |

---

<div align="center">

Built with ❤️ for live events

**[Codemotion](https://www.codemotion.com)** — Conference 2026

</div>

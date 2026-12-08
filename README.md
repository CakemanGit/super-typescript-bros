<div align="center">

# 🍄 SUPER TYPESCRIPT BROS.

**High-FPS Browser Platformer Engine & Retro Arcade Experience**

[![Release](https://shields.io)](https://github.com)
[![Vercel](https://shields.io)](https://vercel.app)
[![TypeScript](https://shields.io)](https://typescriptlang.org)
[![PixiJS](https://shields.io)](https://pixijs.com)
[![React](https://shields.io)](https://react.dev)
[![TanStack](https://shields.io)](https://tanstack.com)
[![Vite](https://shields.io)](https://vitejs.dev)
[![Tailwind CSS](https://shields.io)](https://tailwindcss.com)
[![Last Commit](https://shields.io)](https://github.com)

[🎮 Play Live Demo](https://vercel.app) · [🐞 Report Bug](https://github.com/CakemanGit/super-typescript-bros/issues) · [📦 Releases](https://github.com/CakemanGit/super-typescript-bros/releases)

</div>

---

## ✨ Overview

**SUPER TYPESCRIPT BROS.** is a modern, deterministic 2D platformer engine built from scratch in **TypeScript** and rendered via WebGL/WebGPU using **PixiJS v8**. Designed for ultra-smooth gameplay up to **165 FPS**, it blends classic 8-bit arcade mechanics with modern browser shaders, procedural modes, and developer tools.

## 🚀 Key Features

* **⚡ Deterministic High-FPS Physics:** Fixed-timestep physics loop running smoothly up to **165 FPS** with sub-pixel movement and precise AABB collision resolution.
* **🌍 8 Full Worlds + Secret Null World (-1):** Complete classic campaign plus a hidden glitched **Null World (-1)** experience.
* **♾️ Endless Mode:** Procedural level streaming for infinite replayability and high-score chasing.
* **📺 Authentic CRT & Aspect Ratio Modes:** Toggle real-time CRT scanline/curvature shaders and switch seamlessly between `4:3`, `16:9`, and `21:9` aspect ratios.
* **💻 Built-in Developer Console (`~`):** Press tilde (`~`) anytime during gameplay to open the interactive cheat & debug console.
* **💾 Zero-Latency Local Saves:** Instant persistent high-score and settings storage directly in the browser.

## 🎮 Controls

| Key | Action |
| :--- | :--- |
| `A` / `D` or `←` / `→` | Move Left / Right |
| `W` / `Space` / `↑` | Jump (Hold for higher jump) |
| `S` / `↓` | Crouch / Enter Warp Pipe |
| `Shift` | Sprint / Fireball |
| `~` (Tilde) | Toggle Developer & Cheat Console |
| `Esc` / `P` | Pause Menu & Display Settings |

## 🛠 Tech Stack

* **Core Engine & Rendering:** PixiJS v8 (`pixi.js`), Custom Fixed-Timestep Physics Loop
* **Language:** TypeScript 5.7 (`strict: true`)
* **UI & Routing:** React 19, TanStack Router & Start, Zustand, Radix UI
* **Styling:** Tailwind CSS v4
* **Build & Tooling:** Vite 8, ESLint, Prettier

## 📦 Local Development

```bash
# 1. Clone the repository
git clone https://github.com
cd super-typescript-bros

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Build for production
npm run build
```

---

<div align="center">

Developed by **[CakemanHD](https://github.com/CakemanGit/CakemanGit)** © 2026

</div>

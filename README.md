<div align="center">

# 🍄 SUPER TYPESCRIPT BROS.

**High-FPS Browser Platformer Engine & Retro Arcade Experience**

[![Release](https://shields.io/github/v/release/CakemanGit/super-typescript-bros?style=for-the-badge&color=brightgreen)](https://github.com)
[![Vercel](https://shields.io/website?url=https%3A%2F%2Fsuper-typescript-bros.vercel.app&style=for-the-badge&label=Live%20Demo)](https://vercel.app)
[![TypeScript](https://shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![PixiJS](https://shields.io/badge/PixiJS-v8.23-E72264?style=for-the-badge)](https://pixijs.com)
[![React](https://shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TanStack](https://shields.io/badge/TanStack-Start-FF4154?style=for-the-badge)](https://tanstack.com)
[![Vite](https://shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Last Commit](https://shields.io/github/last-commit/CakemanGit/super-typescript-bros?style=for-the-badge&color=orange)](https://github.com)

[🎮 Play Live Demo](https://super-typescript-bros.vercel.app) · [🐞 Report Bug](https://github.com/CakemanGit/super-typescript-bros/issues) · [📦 Releases](https://github.com/CakemanGit/super-typescript-bros/releases)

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

## 📸 Screenshots

<div align="center">

| Title Screen & World Select | World 1-1 (CRT Shader Mode) |
| :---: | :---: |
| <img width="1895" height="1030" alt="Знімок екрана 2026-12-08 210555" src="https://github.com/user-attachments/assets/d4cc0a76-072c-44ad-b694-fa784b5ff043" /> | !<img width="1617" height="897" alt="Знімок екрана 2026-12-08 210613" src="https://github.com/user-attachments/assets/c08e96a3-0e45-4332-96d1-88d457a99a11" /> |

| Secret Null World (-1) | Developer Cheat Console (`~`) |
| :---: | :---: |
| <img width="1613" height="893" alt="Знімок екрана 2026-12-08 210639" src="https://github.com/user-attachments/assets/50dbc67f-efc3-4308-a65a-0fa3108445be" /> | !<img width="1917" height="1030" alt="Знімок екрана 2026-12-08 210659" src="https://github.com/user-attachments/assets/1dcde7e2-ba79-4ada-9e3d-fbcc515a7dfe" /> |

</div>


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

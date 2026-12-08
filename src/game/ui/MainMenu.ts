import { LEVELS } from "@/game/world/levelScripts";

/** Menu card markup. Shared with the route so the first HTML paint matches the live menu. */
export function menuShellHtml(): string {
  const worlds = [1, 2, 3, 4, 5, 6, 7, 8]
    .map((world) => {
      const buttons = [1, 2, 3, 4]
        .map((level) => {
          const id = `${world}-${level}`;
          const meta = LEVELS.find((entry) => entry.id === id);
          return `<button type="button" data-level="${id}"><b>${id}</b><small>${meta?.name ?? ""}</small></button>`;
        })
        .join("");
      return `<div class="stb-world"><span>World ${world}</span><div class="stb-world-row">${buttons}</div></div>`;
    })
    .join("");
  return `
      <div class="stb-menu-card">
        <p class="stb-eyebrow">A 165 FPS fixed-timestep platformer</p>
        <h1><span>SUPER</span><span>TYPESCRIPT</span><span>BROS.</span></h1>
        <p class="stb-by">by CakemanHD</p>
        <p class="stb-lead">Run, jump, and compile your way across eight worlds. Arrows or A/D move, Z or Space jumps, X or Shift runs and shoots.</p>
        <div class="stb-menu-actions">
          <button type="button" data-start="1-1" class="stb-primary">Start</button>
          <button type="button" data-endless>Endless</button>
          <button type="button" data-null>Null World</button>
          <button type="button" data-settings>Settings</button>
        </div>
        <p class="stb-best">Best score <b data-best>000000</b></p>
        <div class="stb-levels">${worlds}</div>
        <p class="stb-hint">Esc pauses · ~ opens the cheat console · Down enters marked pipes</p>
      </div>`;
}

export class MainMenu {
  readonly el: HTMLElement;
  onPlay: (id: string) => void = () => {};
  onSettings: () => void = () => {};
  private best: HTMLElement;

  constructor(parent: HTMLElement) {
    this.el = document.createElement("section");
    this.el.className = "stb-screen stb-menu";
    this.el.innerHTML = menuShellHtml();
    parent.appendChild(this.el);
    const best = this.el.querySelector("[data-best]");
    if (!(best instanceof HTMLElement)) throw new Error("missing best");
    this.best = best;
    this.el.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const button = target.closest("button");
      if (!(button instanceof HTMLButtonElement)) return;
      if (button.dataset.settings !== undefined) {
        this.onSettings();
        return;
      }
      if (button.dataset.endless !== undefined) {
        this.onPlay("ENDLESS");
        return;
      }
      if (button.dataset.null !== undefined) {
        this.onPlay("NULL");
        return;
      }
      const id = button.dataset.start ?? button.dataset.level;
      if (id) this.onPlay(id);
    });
  }

  setBest(score: number): void {
    this.best.textContent = String(score).padStart(6, "0");
  }

  show(): void {
    this.el.hidden = false;
  }

  hide(): void {
    this.el.hidden = true;
  }
}

export class FlowScreens {
  readonly card: HTMLElement;
  readonly pause: HTMLElement;
  readonly over: HTMLElement;
  readonly ending: HTMLElement;
  onResume: () => void = () => {};
  onSettings: () => void = () => {};
  onMenu: () => void = () => {};
  onRetry: () => void = () => {};

  constructor(parent: HTMLElement) {
    this.card = document.createElement("div");
    this.card.className = "stb-card-banner";
    this.card.hidden = true;
    this.card.innerHTML = `<p data-k>WORLD</p><h2 data-id>1-1</h2><p data-name></p>`;
    parent.appendChild(this.card);

    this.pause = this.panel(`
      <h2>Paused</h2>
      <div class="stb-menu-actions">
        <button type="button" data-act="resume" class="stb-primary">Resume</button>
        <button type="button" data-act="settings">Settings</button>
        <button type="button" data-act="menu">Quit to menu</button>
      </div>`);
    this.over = this.panel(`
      <p class="stb-eyebrow">Runtime halted</p>
      <h2>Game Over</h2>
      <p data-score></p>
      <div class="stb-menu-actions">
        <button type="button" data-act="retry" class="stb-primary">Try again</button>
        <button type="button" data-act="menu">Menu</button>
      </div>`);
    this.ending = this.panel(`
      <p class="stb-eyebrow">Exit code 0</p>
      <h2>Build Succeeded</h2>
      <p>The runtime is stable. Eight worlds compiled clean.</p>
      <p data-score></p>
      <p class="stb-by">SUPER TYPESCRIPT BROS. · by CakemanHD</p>
      <div class="stb-menu-actions">
        <button type="button" data-act="menu" class="stb-primary">Menu</button>
      </div>`);
    parent.append(this.pause, this.over, this.ending);
    for (const root of [this.pause, this.over, this.ending]) {
      root.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        const button = target.closest("button");
        if (!(button instanceof HTMLButtonElement)) return;
        const act = button.dataset.act;
        if (act === "resume") this.onResume();
        if (act === "settings") this.onSettings();
        if (act === "menu") this.onMenu();
        if (act === "retry") this.onRetry();
      });
    }
  }

  private panel(html: string): HTMLElement {
    const el = document.createElement("section");
    el.className = "stb-screen";
    el.hidden = true;
    el.innerHTML = `<div class="stb-menu-card stb-narrow">${html}</div>`;
    return el;
  }

  showCard(id: string, name: string): void {
    const kid = this.card.querySelector("[data-id]");
    const kname = this.card.querySelector("[data-name]");
    if (kid) kid.textContent = id === "NULL" ? "-1" : id === "ENDLESS" ? "∞" : id;
    if (kname) kname.textContent = name;
    this.card.hidden = false;
  }

  hideCard(): void {
    this.card.hidden = true;
  }

  showOver(score: number): void {
    const node = this.over.querySelector("[data-score]");
    if (node) node.textContent = `Score ${String(score).padStart(6, "0")}`;
    this.over.hidden = false;
  }

  showEnding(score: number): void {
    const node = this.ending.querySelector("[data-score]");
    if (node) node.textContent = `Final score ${String(score).padStart(6, "0")}`;
    this.ending.hidden = false;
  }
}

export interface HudState {
  score: number;
  coins: number;
  world: string;
  time: number;
  lives: number;
  fps: number;
  frameMs: number;
  history: number[];
  endless: boolean;
  distance: number;
}

export class HUD {
  readonly el: HTMLElement;
  readonly touch: HTMLElement;
  private score: HTMLElement;
  private coins: HTMLElement;
  private world: HTMLElement;
  private time: HTMLElement;
  private lives: HTMLElement;
  private fps: HTMLElement;
  private graph: HTMLCanvasElement;
  private timeLabel: HTMLElement;
  onTouch: ((code: string, down: boolean) => void) | null = null;

  constructor(parent: HTMLElement) {
    this.el = document.createElement("div");
    this.el.className = "stb-hud";
    this.el.innerHTML = `
      <div class="stb-hud-grid">
        <span class="stb-k">TY</span>
        <span class="stb-k stb-coin-label"><i class="stb-coin"></i><b data-coins>00</b></span>
        <span class="stb-k">WORLD</span>
        <span class="stb-k" data-time-label>TIME</span>
        <span data-score>000000</span>
        <span data-lives>×3</span>
        <span data-world>1-1</span>
        <span data-time>400</span>
      </div>
      <div class="stb-telem">
        <span data-fps>165 FPS · 6.1 ms</span>
        <canvas data-graph width="120" height="28"></canvas>
      </div>`;
    parent.appendChild(this.el);
    this.score = this.q("[data-score]");
    this.coins = this.q("[data-coins]");
    this.world = this.q("[data-world]");
    this.time = this.q("[data-time]");
    this.lives = this.q("[data-lives]");
    this.fps = this.q("[data-fps]");
    this.timeLabel = this.q("[data-time-label]");
    this.graph = this.el.querySelector("canvas") as HTMLCanvasElement;

    this.touch = document.createElement("div");
    this.touch.className = "stb-touch";
    this.touch.innerHTML = `
      <div class="stb-pad">
        <button type="button" data-code="ArrowLeft" aria-label="Move left">←</button>
        <button type="button" data-code="ArrowRight" aria-label="Move right">→</button>
        <button type="button" data-code="ArrowDown" aria-label="Crouch or enter pipe">↓</button>
      </div>
      <div class="stb-pad stb-pad-right">
        <button type="button" data-code="KeyX" aria-label="Run and shoot">Run</button>
        <button type="button" data-code="Space" class="stb-jump" aria-label="Jump">Jump</button>
      </div>`;
    parent.appendChild(this.touch);
    for (const button of this.touch.querySelectorAll("button")) {
      const code = button.dataset.code ?? "";
      const down = (event: Event) => {
        event.preventDefault();
        this.onTouch?.(code, true);
      };
      const up = (event: Event) => {
        event.preventDefault();
        this.onTouch?.(code, false);
      };
      button.addEventListener("pointerdown", down);
      button.addEventListener("pointerup", up);
      button.addEventListener("pointercancel", up);
      button.addEventListener("pointerleave", up);
    }
  }

  private q(sel: string): HTMLElement {
    const node = this.el.querySelector(sel);
    if (!(node instanceof HTMLElement)) throw new Error(`Missing HUD node ${sel}`);
    return node;
  }

  setPlayChrome(on: boolean): void {
    this.el.hidden = !on;
    this.touch.hidden = !on;
  }

  update(state: HudState): void {
    this.score.textContent = String(Math.max(0, Math.floor(state.score))).padStart(6, "0");
    this.coins.textContent = String(state.coins % 100).padStart(2, "0");
    this.world.textContent = state.world;
    this.lives.textContent = `×${state.lives}`;
    this.timeLabel.textContent = state.endless ? "DIST" : "TIME";
    this.time.textContent = state.endless
      ? String(state.distance).padStart(3, "0")
      : String(Math.max(0, Math.ceil(state.time))).padStart(3, "0");
    this.fps.textContent = `${Math.round(state.fps)} FPS · ${state.frameMs.toFixed(1)} ms`;
    const ctx = this.graph.getContext("2d");
    if (!ctx) return;
    const w = this.graph.width;
    const h = this.graph.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(14,20,40,0.45)";
    ctx.fillRect(0, 0, w, h);
    const cap = 32;
    ctx.strokeStyle = "#f5c542";
    ctx.beginPath();
    ctx.moveTo(0, h - (16.6 / cap) * h);
    ctx.lineTo(w, h - (16.6 / cap) * h);
    ctx.stroke();
    ctx.fillStyle = "#7eb6ff";
    const hist = state.history;
    const barW = w / 72;
    hist.forEach((ms, i) => {
      const bh = Math.max(1, Math.min(h, (ms / cap) * h));
      ctx.fillRect(i * barW, h - bh, Math.max(1, barW - 1), bh);
    });
  }
}

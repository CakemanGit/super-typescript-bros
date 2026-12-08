import type { BindAction, Binds } from "@/game/types";
import { DEFAULT_BINDS } from "@/game/types";

export interface FrameInput {
  left: boolean;
  right: boolean;
  down: boolean;
  up: boolean;
  jumpHeld: boolean;
  jumpPressed: boolean;
  runHeld: boolean;
  runPressed: boolean;
  pausePressed: boolean;
  cheatPressed: boolean;
}

interface PadState {
  left: boolean;
  right: boolean;
  down: boolean;
  up: boolean;
  jump: boolean;
  run: boolean;
  pause: boolean;
}

const EMPTY_PAD: PadState = {
  left: false,
  right: false,
  down: false,
  up: false,
  jump: false,
  run: false,
  pause: false,
};

export class Input {
  binds: Binds = {
    left: [...DEFAULT_BINDS.left],
    right: [...DEFAULT_BINDS.right],
    down: [...DEFAULT_BINDS.down],
    jump: [...DEFAULT_BINDS.jump],
    run: [...DEFAULT_BINDS.run],
    pause: [...DEFAULT_BINDS.pause],
    cheat: [...DEFAULT_BINDS.cheat],
  };

  private held = new Set<string>();
  private prev = new Set<string>();
  private qa: string[] | null = null;
  private pad: PadState = { ...EMPTY_PAD };
  capture: BindAction | null = null;
  onRebind: ((action: BindAction, code: string) => void) | null = null;

  frame: FrameInput = {
    left: false,
    right: false,
    down: false,
    up: false,
    jumpHeld: false,
    jumpPressed: false,
    runHeld: false,
    runPressed: false,
    pausePressed: false,
    cheatPressed: false,
  };

  attach(target: HTMLElement): () => void {
    const down = (e: KeyboardEvent) => {
      if (this.capture) {
        e.preventDefault();
        const action = this.capture;
        this.capture = null;
        this.onRebind?.(action, e.code);
        return;
      }
      if (this.isGameCode(e.code)) e.preventDefault();
      this.held.add(e.code);
    };
    const up = (e: KeyboardEvent) => {
      this.held.delete(e.code);
    };
    const blur = () => {
      this.held.clear();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    target.addEventListener("contextmenu", (e) => e.preventDefault());
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }

  /** QA / touch inject. Pass null to release the override. Held until changed. */
  setQa(codes: string[] | null): void {
    this.qa = codes;
  }

  holdTouch(code: string, on: boolean): void {
    if (on) this.held.add(code);
    else this.held.delete(code);
  }

  private isGameCode(code: string): boolean {
    for (const list of Object.values(this.binds)) {
      if (list.includes(code)) return true;
    }
    return false;
  }

  private pollPad(): void {
    this.pad = { ...EMPTY_PAD };
    const pads = navigator.getGamepads?.();
    if (!pads) return;
    for (const g of pads) {
      if (!g) continue;
      const ax = g.axes[0] ?? 0;
      const ay = g.axes[1] ?? 0;
      this.pad.left = this.pad.left || ax < -0.35 || !!g.buttons[14]?.pressed;
      this.pad.right = this.pad.right || ax > 0.35 || !!g.buttons[15]?.pressed;
      this.pad.up = this.pad.up || ay < -0.45 || !!g.buttons[12]?.pressed;
      this.pad.down = this.pad.down || ay > 0.45 || !!g.buttons[13]?.pressed;
      this.pad.jump = this.pad.jump || !!g.buttons[0]?.pressed;
      this.pad.run = this.pad.run || !!g.buttons[1]?.pressed || !!g.buttons[2]?.pressed;
      this.pad.pause = this.pad.pause || !!g.buttons[9]?.pressed;
    }
  }

  private codeDown(code: string): boolean {
    return this.held.has(code);
  }

  private actionDown(action: BindAction): boolean {
    return this.binds[action].some((code) => this.codeDown(code));
  }

  beginFrame(): void {
    this.pollPad();
    const effective = new Set<string>();
    if (this.qa) {
      for (const code of this.qa) effective.add(code);
    } else {
      for (const code of this.held) effective.add(code);
      if (this.pad.left) effective.add("__padLeft");
      if (this.pad.right) effective.add("__padRight");
      if (this.pad.down) effective.add("__padDown");
      if (this.pad.up) effective.add("__padUp");
      if (this.pad.jump) effective.add("__padJump");
      if (this.pad.run) effective.add("__padRun");
      if (this.pad.pause) effective.add("__padPause");
    }
    const has = (code: string) => effective.has(code);
    const had = (code: string) => this.prev.has(code);
    const down = (action: BindAction) => this.binds[action].some(has);
    const was = (action: BindAction) => this.binds[action].some(had);
    const jumpHeld = down("jump") || has("__padJump");
    const runHeld = down("run") || has("__padRun");
    const pauseHeld = down("pause") || has("__padPause");
    this.frame = {
      left: down("left") || has("__padLeft"),
      right: down("right") || has("__padRight"),
      down: down("down") || has("__padDown"),
      up: has("__padUp") || has("ArrowUp") || has("KeyW"),
      jumpHeld,
      jumpPressed: jumpHeld && !(was("jump") || had("__padJump")),
      runHeld,
      runPressed: runHeld && !(was("run") || had("__padRun")),
      pausePressed: pauseHeld && !(was("pause") || had("__padPause")),
      cheatPressed: down("cheat") && !was("cheat"),
    };
    this.prev = effective;
  }
}

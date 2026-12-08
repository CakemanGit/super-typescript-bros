import { FIXED_DT_MS } from "@/game/physics/Constants";

/**
 * Decoupled loop: physics accumulates at a fixed 120 Hz step, rendering runs
 * on requestAnimationFrame and can be capped (60/120/144/165) or left uncapped.
 * `alpha` is the leftover accumulator fraction used for render interpolation.
 */
export class GameLoop {
  fpsCap = 165;
  timeScale = 1;
  paused = false;
  onBegin: ((frameMs: number) => void) | null = null;
  onFixed: ((dt: number) => void) | null = null;
  onRender: ((alpha: number, frameMs: number) => void) | null = null;

  private raf = 0;
  private last = 0;
  private lastPresent = 0;
  private acc = 0;
  private running = false;
  fps = 0;
  frameMs = 0;
  private frames = 0;
  private fpsStamp = 0;
  frameHistory: number[] = [];

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.lastPresent = this.last;
    this.fpsStamp = this.last;
    const tick = (now: number) => {
      this.raf = requestAnimationFrame(tick);
      if (!this.running) return;
      const cap = this.fpsCap;
      if (cap > 0 && now - this.lastPresent < 1000 / cap - 0.4) return;
      let frame = now - this.last;
      this.last = now;
      this.lastPresent = now;
      if (frame > 50) frame = 50;
      if (frame < 0) frame = 0;
      this.frameMs = frame;
      this.frames += 1;
      if (now - this.fpsStamp >= 400) {
        this.fps = (this.frames * 1000) / (now - this.fpsStamp);
        this.frames = 0;
        this.fpsStamp = now;
      }
      this.frameHistory.push(frame);
      if (this.frameHistory.length > 72) this.frameHistory.shift();
      this.onBegin?.(frame);
      if (!this.paused) {
        this.acc += frame * this.timeScale;
        let steps = 0;
        while (this.acc >= FIXED_DT_MS && steps < 12) {
          this.onFixed?.(FIXED_DT_MS / 1000);
          this.acc -= FIXED_DT_MS;
          steps += 1;
        }
        if (steps >= 12) this.acc = 0;
      }
      const alpha = Math.max(0, Math.min(1, this.acc / FIXED_DT_MS));
      this.onRender?.(alpha, frame);
    };
    this.raf = requestAnimationFrame(tick);
  }

  stop(): void {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
}

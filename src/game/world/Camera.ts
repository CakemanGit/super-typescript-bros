import { TILE, VIEW_H, viewWidth } from "@/game/physics/Constants";
import type { AspectMode } from "@/game/types";

/** Deadzone horizontal camera. Pixel-rounded so sprites never shimmer. */
export class Camera {
  x = 0;
  shake = 0;
  viewW = viewWidth("16:9");
  viewH = VIEW_H;

  setAspect(aspect: AspectMode): void {
    this.viewW = viewWidth(aspect);
  }

  update(focusX: number, levelPx: number): void {
    const left = this.x + this.viewW * 0.34;
    const right = this.x + this.viewW * 0.52;
    if (focusX < left) this.x = focusX - this.viewW * 0.34;
    else if (focusX > right) this.x = focusX - this.viewW * 0.52;
    const max = Math.max(0, levelPx - this.viewW);
    if (this.x < 0) this.x = 0;
    if (this.x > max) this.x = max;
    if (this.shake > 0.2) this.shake *= 0.86;
    else this.shake = 0;
  }

  /** Integer scroll plus a decaying hit shake. */
  originX(): number {
    const j = this.shake > 0 ? Math.sin(this.shake * 18) * this.shake : 0;
    return Math.round(this.x + j);
  }

  originY(): number {
    const j = this.shake > 0 ? Math.cos(this.shake * 15) * this.shake * 0.45 : 0;
    return Math.round(j);
  }

  bump(): void {
    this.shake = Math.min(5, this.shake + 2.4);
  }

  contains(px: number, margin = TILE * 2): boolean {
    return px > this.x - margin && px < this.x + this.viewW + margin;
  }
}

import { isHazard, isHidden, isOneWay, isSolid, TILE } from "@/game/physics/Constants";

export interface TileWorld {
  width: number;
  height: number;
  tile(x: number, y: number): number;
}

export interface Body {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  grounded: boolean;
}

export interface MoveResult {
  hitWall: boolean;
  hitCeiling: boolean;
  grounded: boolean;
  hazard: boolean;
  ceilY: number;
}

const INSET = 1.25;

export function moveBody(b: Body, world: TileWorld, dt: number, allowOneWay = true): MoveResult {
  const res: MoveResult = {
    hitWall: false,
    hitCeiling: false,
    grounded: false,
    hazard: false,
    ceilY: -1,
  };

  b.x += b.vx * dt;
  if (b.vx !== 0) {
    const dir = Math.sign(b.vx);
    const y0 = Math.floor((b.y + INSET) / TILE);
    const y1 = Math.floor((b.y + b.h - INSET) / TILE);
    if (dir > 0) {
      const x1 = Math.floor((b.x + b.w - 0.001) / TILE);
      for (let ty = y0; ty <= y1; ty++) {
        if (isSolid(world.tile(x1, ty))) {
          b.x = x1 * TILE - b.w;
          b.vx = 0;
          res.hitWall = true;
          break;
        }
      }
    } else {
      const x0 = Math.floor(b.x / TILE);
      for (let ty = y0; ty <= y1; ty++) {
        if (isSolid(world.tile(x0, ty))) {
          b.x = (x0 + 1) * TILE;
          b.vx = 0;
          res.hitWall = true;
          break;
        }
      }
    }
  }

  const prevBottom = b.y + b.h;
  b.y += b.vy * dt;
  b.grounded = false;

  if (b.vy >= 0) {
    const y1 = Math.floor((b.y + b.h - 0.001) / TILE);
    const x0 = Math.floor((b.x + INSET) / TILE);
    const x1 = Math.floor((b.x + b.w - INSET) / TILE);
    for (let tx = x0; tx <= x1; tx++) {
      const id = world.tile(tx, y1);
      if (isSolid(id)) {
        b.y = y1 * TILE - b.h;
        b.vy = 0;
        b.grounded = true;
        res.grounded = true;
        break;
      }
      if (allowOneWay && isOneWay(id)) {
        const top = y1 * TILE;
        if (prevBottom <= top + 2) {
          b.y = top - b.h;
          b.vy = 0;
          b.grounded = true;
          res.grounded = true;
          break;
        }
      }
    }
  } else {
    const y0 = Math.floor(b.y / TILE);
    const x0 = Math.floor((b.x + INSET) / TILE);
    const x1 = Math.floor((b.x + b.w - INSET) / TILE);
    for (let tx = x0; tx <= x1; tx++) {
      const id = world.tile(tx, y0);
      if (isSolid(id) || isHidden(id)) {
        b.y = (y0 + 1) * TILE;
        b.vy = 0;
        res.hitCeiling = true;
        res.ceilY = y0;
        break;
      }
    }
  }

  const x0 = Math.floor((b.x + 1) / TILE);
  const x1 = Math.floor((b.x + b.w - 1) / TILE);
  const y0 = Math.floor((b.y + 1) / TILE);
  const y1 = Math.floor((b.y + b.h - 1) / TILE);
  for (let ty = y0; ty <= y1 && !res.hazard; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      if (isHazard(world.tile(tx, ty))) {
        res.hazard = true;
        break;
      }
    }
  }
  return res;
}

export function overlap(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

/** Buckets of 4 tiles. Only entities near the query box are tested. */
export class SpatialHash<T extends { x: number; y: number; w: number; h: number }> {
  private cells = new Map<number, T[]>();

  clear(): void {
    this.cells.clear();
  }

  private key(cx: number, cy: number): number {
    return cy * 4096 + cx;
  }

  private cellOf(px: number): number {
    return Math.floor(px / (TILE * 4));
  }

  insert(item: T): void {
    const x0 = this.cellOf(item.x);
    const x1 = this.cellOf(item.x + item.w);
    const y0 = this.cellOf(item.y);
    const y1 = this.cellOf(item.y + item.h);
    for (let cy = y0; cy <= y1; cy++) {
      for (let cx = x0; cx <= x1; cx++) {
        const k = this.key(cx, cy);
        const list = this.cells.get(k);
        if (list) list.push(item);
        else this.cells.set(k, [item]);
      }
    }
  }

  query(x: number, y: number, w: number, h: number, out: T[]): T[] {
    out.length = 0;
    const seen = new Set<T>();
    const x0 = this.cellOf(x);
    const x1 = this.cellOf(x + w);
    const y0 = this.cellOf(y);
    const y1 = this.cellOf(y + h);
    for (let cy = y0; cy <= y1; cy++) {
      for (let cx = x0; cx <= x1; cx++) {
        const list = this.cells.get(this.key(cx, cy));
        if (!list) continue;
        for (const item of list) {
          if (seen.has(item)) continue;
          seen.add(item);
          out.push(item);
        }
      }
    }
    return out;
  }
}

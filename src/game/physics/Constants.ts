import type { AspectMode } from "@/game/types";

export const TILE = 16;
export const LEVEL_ROWS = 15;
export const VIEW_H = LEVEL_ROWS * TILE;

/** Physics integrates at 120 Hz. Rendering interpolates toward the display rate. */
export const PHYSICS_HZ = 120;
export const FIXED_DT = 1 / PHYSICS_HZ;
export const FIXED_DT_MS = 1000 / PHYSICS_HZ;

/**
 * Speeds are pixels/second, tuned to the published NES Super Mario Bros. per-frame
 * figures (walk 1.5625 px, run 2.5625 px, jump ~5 px, gravity ~0.22–0.34 px
 * at 60 Hz) so motion stays authentic while the renderer runs uncapped.
 */
export const WALK_MAX = 1.5625 * 60;
export const RUN_MAX = 2.5625 * 60;
export const WALK_ACCEL = 0.09 * 60 * 60;
export const RUN_ACCEL = 0.13 * 60 * 60;
export const FRICTION = 0.11 * 60 * 60;
export const SKID_FRICTION = 0.24 * 60 * 60;
export const GRAVITY_RISE = 0.2 * 60 * 60;
export const GRAVITY_FALL = 0.34 * 60 * 60;
export const JUMP = 4.85 * 60;
export const JUMP_RUN = 5.25 * 60;
export const TERMINAL = 6 * 60;
export const STOMP_BOUNCE = 4.1 * 60;
export const ENEMY_WALK = 0.55 * 60;
export const SHELL_SPEED = 3.15 * 60;
export const COYOTE = 0.08;
export const JUMP_BUFFER = 0.11;

export const T = {
  EMPTY: 0,
  GROUND: 1,
  BRICK: 2,
  Q_COIN: 3,
  Q_BYTE: 4,
  Q_STAR: 5,
  Q_LIFE: 6,
  USED: 7,
  PIPE: 8,
  COIN: 9,
  FLAG: 10,
  H_COIN: 11,
  H_BYTE: 12,
  H_STAR: 13,
  H_LIFE: 14,
  PLATFORM: 15,
  SPIKE: 16,
  BRICK_COIN: 17,
  HARD: 18,
  CASTLE: 19,
} as const;

export type TileId = (typeof T)[keyof typeof T];

const SOLID = new Set<number>([
  T.GROUND,
  T.BRICK,
  T.Q_COIN,
  T.Q_BYTE,
  T.Q_STAR,
  T.Q_LIFE,
  T.USED,
  T.PIPE,
  T.BRICK_COIN,
  T.HARD,
  T.CASTLE,
]);

export function isSolid(id: number): boolean {
  return SOLID.has(id);
}

export function isOneWay(id: number): boolean {
  return id === T.PLATFORM;
}

export function isHazard(id: number): boolean {
  return id === T.SPIKE;
}

export function isQuery(id: number): boolean {
  return id === T.Q_COIN || id === T.Q_BYTE || id === T.Q_STAR || id === T.Q_LIFE;
}

export function isHidden(id: number): boolean {
  return id === T.H_COIN || id === T.H_BYTE || id === T.H_STAR || id === T.H_LIFE;
}

export function viewWidth(aspect: AspectMode): number {
  const ratio = aspect === "4:3" ? 4 / 3 : aspect === "21:9" ? 21 / 9 : 16 / 9;
  return Math.max(TILE * 16, Math.round((VIEW_H * ratio) / TILE) * TILE);
}

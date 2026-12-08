import { blockFromItem } from "@/game/entities/Block";
import { Enemy } from "@/game/entities/Enemy";
import { isSolid, LEVEL_ROWS, T } from "@/game/physics/Constants";
import type { ThemeId } from "@/game/types";
import { levelMeta, type LevelJSON, type Op } from "@/game/world/levelScripts";

export interface Decor {
  x: number;
  y: number;
  kind: "cloud" | "bush" | "hill";
}

export interface Warp {
  tx: number;
  ty: number;
  to: string;
}

export interface LevelData {
  id: string;
  name: string;
  theme: ThemeId;
  music: LevelJSON["music"];
  time: number;
  grip: number;
  grav: number;
  width: number;
  height: number;
  tiles: Uint8Array;
  enemies: Enemy[];
  warps: Warp[];
  decor: Decor[];
  boss: boolean;
  endless: boolean;
  seed: number;
}

const H = LEVEL_ROWS;

function tileIndex(width: number, x: number, y: number): number {
  return y * width + x;
}

export function makeTileAccess(level: LevelData): {
  width: number;
  height: number;
  tile: (x: number, y: number) => number;
  setTile: (x: number, y: number, id: number) => void;
} {
  return {
    get width() {
      return level.width;
    },
    height: level.height,
    tile(x: number, y: number): number {
      if (y < 0 || x < 0 || x >= level.width) return T.HARD;
      if (y >= level.height) return T.EMPTY;
      return level.tiles[tileIndex(level.width, x, y)] ?? T.EMPTY;
    },
    setTile(x: number, y: number, id: number): void {
      if (x < 0 || y < 0 || x >= level.width || y >= level.height) return;
      level.tiles[tileIndex(level.width, x, y)] = id;
    },
  };
}

function findStandY(cols: number[][], x: number, heightPx: number): number {
  const col = cols[x];
  if (!col) return 32;
  for (let y = 0; y < H; y++) {
    if (isSolid(col[y] ?? 0) || col[y] === T.PLATFORM) return y * 16 - heightPx;
  }
  return 32;
}

export function compile(id: string, name: string, json: LevelJSON, seed = 1): LevelData {
  const cols: number[][] = [];
  const enemies: Enemy[] = [];
  const warps: Warp[] = [];
  let boss = false;

  const ensure = (n: number) => {
    while (cols.length < n) cols.push(Array<number>(H).fill(0));
  };
  const paintGround = (x: number, gh: number, id: number) => {
    for (let y = H - gh; y < H; y++) cols[x]![y] = id;
    if (json.ceiling) {
      cols[x]![0] = T.HARD;
      cols[x]![1] = T.HARD;
    }
  };
  const addCols = (n: number, fill: (x: number) => void) => {
    for (let i = 0; i < n; i++) {
      const x = cols.length;
      ensure(x + 1);
      fill(x);
    }
  };
  const at = (dx: number): number => (dx < 0 ? cols.length + dx : dx);

  const run = (op: Op) => {
    switch (op.op) {
      case "ground":
        addCols(op.n, (x) => paintGround(x, op.h ?? 2, T.GROUND));
        break;
      case "gap":
        addCols(op.n, (x) => {
          if (json.ceiling) {
            cols[x]![0] = T.HARD;
            cols[x]![1] = T.HARD;
          }
        });
        break;
      case "lava":
        addCols(op.n, (x) => {
          cols[x]![H - 1] = T.SPIKE;
          cols[x]![H - 2] = T.SPIKE;
          if (json.ceiling) {
            cols[x]![0] = T.HARD;
            cols[x]![1] = T.HARD;
          }
        });
        break;
      case "pipe": {
        const x0 = cols.length;
        addCols(2, (x) => paintGround(x, 2, T.GROUND));
        const surface = H - 2;
        for (let i = 0; i < 2; i++) {
          for (let k = 0; k < op.h; k++) {
            const y = surface - 1 - k;
            if (y >= (json.ceiling ? 2 : 0)) cols[x0 + i]![y] = T.PIPE;
          }
        }
        const top = surface - op.h;
        if (op.snap) {
          const snap = new Enemy("snapjaw", x0 * 16 + 1, top * 16);
          snap.pipeX = x0 * 16;
          snap.homeY = top * 16;
          snap.y = top * 16 + 16;
          enemies.push(snap);
        }
        if (op.warp) warps.push({ tx: x0, ty: top, to: op.warp });
        break;
      }
      case "stairs":
      case "stairdown":
      case "pyramid": {
        const n = op.n;
        const total = op.op === "pyramid" ? n * 2 - 1 : n;
        const limit = json.ceiling ? 2 : 0;
        for (let i = 0; i < total; i++) {
          const x = cols.length;
          ensure(x + 1);
          paintGround(x, 2, T.GROUND);
          let extra = i + 1;
          if (op.op === "stairdown") extra = n - i;
          else if (op.op === "pyramid") extra = i < n ? i + 1 : total - i;
          const surface = H - 2;
          for (let k = 0; k < extra; k++) {
            const y = surface - 1 - k;
            if (y >= limit) cols[x]![y] = T.HARD;
          }
        }
        break;
      }
      case "bridge":
        addCols(op.n, (x) => {
          const y = Math.max(2, Math.min(H - 2, op.y));
          cols[x]![y] = T.PLATFORM;
          if (json.ceiling) {
            cols[x]![0] = T.HARD;
            cols[x]![1] = T.HARD;
          }
        });
        break;
      case "block": {
        const x = at(op.dx);
        if (x >= 0 && x < cols.length && op.y >= 0 && op.y < H) {
          cols[x]![op.y] = blockFromItem(op.item);
        }
        break;
      }
      case "coins": {
        const x0 = at(op.dx);
        for (let i = 0; i < op.n; i++) {
          const x = x0 + i;
          if (x >= 0 && x < cols.length && op.y >= 0 && op.y < H && cols[x]![op.y] === T.EMPTY) {
            cols[x]![op.y] = T.COIN;
          }
        }
        break;
      }
      case "enemy": {
        const x = at(op.dx);
        if (x < 0 || x >= cols.length) break;
        const stand = findStandY(cols, x, 14);
        const enemy = new Enemy(op.kind, x * 16 + 1, op.kind === "flyer" ? stand - 58 : stand);
        enemies.push(enemy);
        break;
      }
      case "flag": {
        const x0 = cols.length;
        addCols(14, (x) => paintGround(x, 2, T.GROUND));
        const pole = x0 + 2;
        for (let y = 3; y <= 12; y++) cols[pole]![y] = T.FLAG;
        for (let x = x0 + 8; x <= x0 + 11; x++) {
          for (let y = 9; y <= 12; y++) cols[x]![y] = T.CASTLE;
        }
        break;
      }
      case "boss": {
        boss = true;
        addCols(24, (x) => paintGround(x, 2, T.GROUND));
        const x = cols.length - 8;
        const bossEnemy = new Enemy("boss", x * 16, findStandY(cols, x, 30));
        enemies.push(bossEnemy);
        break;
      }
      default:
        break;
    }
  };

  for (const op of json.ops) run(op);

  const width = Math.max(20, cols.length);
  ensure(width);
  const tiles = new Uint8Array(width * H);
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < H; y++) tiles[tileIndex(width, x, y)] = cols[x]![y] ?? 0;
  }

  const decor: Decor[] = [];
  const sky = json.theme === "meadow" || json.theme === "desert" || json.theme === "water" || json.theme === "snow" || json.theme === "sky";
  if (sky) {
    for (let x = 6; x < width; x += 18) {
      decor.push({ x: x * 16, y: 18 + ((x * 7) % 36), kind: "cloud" });
      decor.push({ x: x * 16 + 80, y: 48 + ((x * 5) % 24), kind: "hill" });
    }
    for (let x = 8; x < width; x += 11) {
      const col = cols[x];
      if (col && col[H - 3] === T.EMPTY && isSolid(col[H - 2] ?? 0)) {
        decor.push({ x: x * 16, y: (H - 3) * 16, kind: "bush" });
      }
    }
  }

  return {
    id,
    name,
    theme: json.theme,
    music: json.music,
    time: json.time,
    grip: json.grip,
    grav: json.grav,
    width,
    height: H,
    tiles,
    enemies,
    warps,
    decor,
    boss,
    endless: !!json.endless,
    seed,
  };
}

export function loadLevel(id: string): LevelData {
  if (id === "ENDLESS") return buildEndless(Date.now() % 100000);
  const meta = levelMeta(id);
  if (!meta) throw new Error(`Unknown level ${id}`);
  return compile(meta.id, meta.name, meta.json);
}

function mulberry(seed: number): () => number {
  let s = seed % 2147483646;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export function buildEndless(seed: number, chunks = 28): LevelData {
  const rnd = mulberry(seed || 1);
  const ops: Op[] = [{ op: "ground", n: 20 }];
  for (let i = 0; i < chunks; i++) {
    const groundN = 6 + Math.floor(rnd() * (10 - Math.min(4, i / 4)));
    ops.push({ op: "ground", n: groundN });
    if (rnd() > 0.45) {
      const kind = rnd() > 0.72 ? "flyer" : rnd() > 0.45 ? "sheller" : "gloob";
      ops.push({ op: "enemy", dx: -3 - Math.floor(rnd() * 4), kind });
    }
    if (rnd() > 0.62) {
      ops.push({
        op: "block",
        dx: -4,
        y: rnd() > 0.5 ? 9 : 6,
        item: rnd() > 0.82 ? "byte" : rnd() > 0.93 ? "star" : "coin",
      });
    }
    if (i > 1 && rnd() > 0.42) {
      const span = Math.min(4, 1 + Math.floor(i / 6) + Math.floor(rnd() * 2));
      if (rnd() > 0.55) ops.push({ op: "bridge", n: 3 + Math.floor(rnd() * 3), y: rnd() > 0.5 ? 11 : 12 });
      else ops.push({ op: "gap", n: span });
    }
    if (i % 6 === 5) ops.push({ op: "pipe", h: 2 + Math.floor(rnd() * 2), snap: rnd() > 0.45 });
  }
  const json: LevelJSON = {
    theme: "meadow",
    music: "overworld",
    time: 0,
    grip: 1,
    grav: 1,
    endless: true,
    ops,
  };
  return compile("ENDLESS", "Endless Compile", json, seed);
}

export function appendEndless(level: LevelData): void {
  if (!level.endless) return;
  const extra = buildEndless((level.seed + level.width * 13) % 1000003, 8);
  const w = level.width + extra.width;
  const tiles = new Uint8Array(w * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < level.width; x++) tiles[tileIndex(w, x, y)] = level.tiles[tileIndex(level.width, x, y)] ?? 0;
    for (let x = 0; x < extra.width; x++) tiles[tileIndex(w, x + level.width, y)] = extra.tiles[tileIndex(extra.width, x, y)] ?? 0;
  }
  level.tiles = tiles;
  for (const enemy of extra.enemies) {
    enemy.x += level.width * 16;
    enemy.prevX = enemy.x;
    enemy.pipeX += level.width * 16;
    level.enemies.push(enemy);
  }
  for (const d of extra.decor) level.decor.push({ ...d, x: d.x + level.width * 16 });
  level.width = w;
  level.seed = extra.seed + 17;
}

export function spawnPlayerXY(level: LevelData): { x: number; y: number } {
  for (let x = 2; x < Math.min(level.width, 12); x++) {
    for (let y = 0; y < level.height; y++) {
      const id = level.tiles[tileIndex(level.width, x, y)] ?? 0;
      if (isSolid(id)) return { x: x * 16, y: y * 16 - 15 };
    }
  }
  return { x: 48, y: 160 };
}

export function stampFlag(level: LevelData, tx: number): void {
  for (let y = 3; y <= 12; y++) {
    if (tx >= 0 && tx < level.width) level.tiles[tileIndex(level.width, tx, y)] = T.FLAG;
  }
}

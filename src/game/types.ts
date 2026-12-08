export type ThemeId =
  | "meadow"
  | "underground"
  | "castle"
  | "desert"
  | "night"
  | "snow"
  | "volcano"
  | "water"
  | "sky"
  | "null";

export type MusicId = "title" | "overworld" | "underground" | "castle" | "night" | "star" | "null";

export type FormId = "small" | "super" | "fire";

export type AspectMode = "4:3" | "16:9" | "21:9";

export type FpsCap = 0 | 60 | 120 | 144 | 165;

export type BlockItem =
  | "coin"
  | "byte"
  | "star"
  | "life"
  | "brick"
  | "bcoin"
  | "hcoin"
  | "hbyte"
  | "hstar"
  | "hlife";

export type EnemyKind = "gloob" | "sheller" | "flyer" | "snapjaw" | "boss" | "orb";

export type SpawnKind = "gloob" | "sheller" | "flyer" | "byte" | "spark" | "star" | "life";

export type BindAction = "left" | "right" | "down" | "jump" | "run" | "pause" | "cheat";

export type Binds = Record<BindAction, string[]>;

export interface Settings {
  fpsCap: FpsCap;
  master: number;
  music: number;
  sfx: number;
  muted: boolean;
  aspect: AspectMode;
  crt: boolean;
  integerScale: boolean;
  binds: Binds;
}

export interface Cheats {
  infiniteStar: boolean;
  infiniteLives: boolean;
  noclip: boolean;
  timeScale: number;
  jumpMult: number;
  gravity: number;
  runMult: number;
  hitboxes: boolean;
  cullGrid: boolean;
  spawn: SpawnKind | null;
}

export const DEFAULT_BINDS: Binds = {
  left: ["ArrowLeft", "KeyA"],
  right: ["ArrowRight", "KeyD"],
  down: ["ArrowDown", "KeyS"],
  jump: ["ArrowUp", "KeyW", "KeyZ", "Space"],
  run: ["ShiftLeft", "ShiftRight", "KeyX", "KeyK"],
  pause: ["Escape"],
  cheat: ["Backquote"],
};

export const DEFAULT_SETTINGS: Settings = {
  fpsCap: 165,
  master: 0.85,
  music: 0.55,
  sfx: 0.8,
  muted: false,
  aspect: "16:9",
  crt: false,
  integerScale: true,
  binds: {
    left: [...DEFAULT_BINDS.left],
    right: [...DEFAULT_BINDS.right],
    down: [...DEFAULT_BINDS.down],
    jump: [...DEFAULT_BINDS.jump],
    run: [...DEFAULT_BINDS.run],
    pause: [...DEFAULT_BINDS.pause],
    cheat: [...DEFAULT_BINDS.cheat],
  },
};

export const DEFAULT_CHEATS: Cheats = {
  infiniteStar: false,
  infiniteLives: false,
  noclip: false,
  timeScale: 1,
  jumpMult: 1,
  gravity: 1,
  runMult: 1,
  hitboxes: false,
  cullGrid: false,
  spawn: null,
};

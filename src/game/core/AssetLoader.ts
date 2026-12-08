import { Texture, TextureStyle } from "pixi.js";
import type { MusicId, ThemeId } from "@/game/types";

export const THEME_SKY: Record<ThemeId, number> = {
  meadow: 0x5c94fc,
  underground: 0x000000,
  castle: 0x14080c,
  desert: 0xf0c56a,
  night: 0x0c1440,
  snow: 0xb9ddf4,
  volcano: 0x2a0c0c,
  water: 0x1d78c0,
  sky: 0x78c6ff,
  null: 0x140818,
};

interface Pal {
  top: string;
  topDark: string;
  dirt: string;
  pebble: string;
  brick: string;
  brickDark: string;
  pipe: string;
  pipeHi: string;
  pipeLo: string;
  hard: string;
  castle: string;
  spike: string;
}

const PALS: Record<ThemeId, Pal> = {
  meadow: { top: "#5cce3c", topDark: "#2e8a22", dirt: "#c46a32", pebble: "#8a4420", brick: "#e06038", brickDark: "#8a3018", pipe: "#2aaa48", pipeHi: "#8af07a", pipeLo: "#146828", hard: "#d0d4dc", castle: "#c84b3a", spike: "#ff5a2a" },
  underground: { top: "#3d7adf", topDark: "#1a3e86", dirt: "#16386a", pebble: "#0c2044", brick: "#3458a8", brickDark: "#182858", pipe: "#3a7a32", pipeHi: "#8ad070", pipeLo: "#184018", hard: "#2a4a88", castle: "#4060b0", spike: "#4a78d0" },
  castle: { top: "#6a6870", topDark: "#3a3840", dirt: "#2a282e", pebble: "#141418", brick: "#6a4038", brickDark: "#3a201c", pipe: "#3a6a48", pipeHi: "#80c890", pipeLo: "#183020", hard: "#4a4850", castle: "#7a5048", spike: "#ff4a18" },
  desert: { top: "#f0d078", topDark: "#c89840", dirt: "#d08840", pebble: "#a06028", brick: "#e08048", brickDark: "#8a4020", pipe: "#c0a050", pipeHi: "#ffe0a0", pipeLo: "#806028", hard: "#e8d0a0", castle: "#c07040", spike: "#e05820" },
  night: { top: "#2f8a48", topDark: "#143820", dirt: "#142818", pebble: "#0a180c", brick: "#6a3060", brickDark: "#301028", pipe: "#246038", pipeHi: "#68c080", pipeLo: "#102818", hard: "#3a4068", castle: "#503060", spike: "#c04080" },
  snow: { top: "#ffffff", topDark: "#c5d8ea", dirt: "#8eb4d4", pebble: "#6a90b0", brick: "#d5e2ee", brickDark: "#8aa4bc", pipe: "#d0e4f4", pipeHi: "#ffffff", pipeLo: "#7aa0c0", hard: "#eef6ff", castle: "#b9c8d8", spike: "#7ec8e8" },
  volcano: { top: "#5a3a30", topDark: "#2a1612", dirt: "#1a1010", pebble: "#3a1810", brick: "#6a2820", brickDark: "#3a100c", pipe: "#4a3030", pipeHi: "#a06050", pipeLo: "#200c0c", hard: "#3a3030", castle: "#5a2820", spike: "#ff6a10" },
  water: { top: "#2aaa78", topDark: "#146848", dirt: "#145040", pebble: "#0c3028", brick: "#c06040", brickDark: "#6a2818", pipe: "#1a8870", pipeHi: "#7ae0c0", pipeLo: "#0c4038", hard: "#d0ece4", castle: "#2a7068", spike: "#1888c0" },
  sky: { top: "#ffffff", topDark: "#d5d8e4", dirt: "#b7bfd0", pebble: "#8e98b0", brick: "#e4e7f0", brickDark: "#a8b0c4", pipe: "#d8dce8", pipeHi: "#ffffff", pipeLo: "#98a0b4", hard: "#f4f6fb", castle: "#c8d0e0", spike: "#8eb4e0" },
  null: { top: "#ff40c8", topDark: "#801060", dirt: "#240818", pebble: "#00ffc8", brick: "#201838", brickDark: "#080010", pipe: "#401850", pipeHi: "#ffa0e0", pipeLo: "#180818", hard: "#302040", castle: "#ff40c8", spike: "#39ffb0" },
};

const THEMES = Object.keys(PALS) as ThemeId[];

function midi(n: number): number {
  return 440 * Math.pow(2, (n - 69) / 12);
}

interface Song {
  bpm: number;
  mel: number[];
  bass: number[];
  harm: number[];
}

const SONGS: Record<MusicId, Song> = {
  title: {
    bpm: 120,
    mel: [72, 76, 79, 84, 79, 76, 74, 72, 71, 72, 76, 79, 76, 74, 72, 67],
    bass: [48, 48, 55, 55, 53, 53, 48, 48, 47, 47, 43, 43, 41, 45, 48, 48],
    harm: [0, 67, 0, 72, 0, 67, 0, 64, 0, 67, 0, 72, 0, 69, 0, 64],
  },
  overworld: {
    bpm: 136,
    mel: [72, 76, 79, 76, 81, 79, 76, 74, 72, 74, 76, 79, 81, 79, 76, 72, 74, 77, 74, 72, 71, 72, 74, 76, 79, 76, 74, 72, 71, 69, 71, 72],
    bass: [48, 48, 55, 55, 53, 53, 50, 50, 48, 48, 47, 47, 45, 45, 48, 48, 46, 46, 53, 53, 43, 43, 50, 50, 48, 48, 45, 45, 43, 43, 47, 48],
    harm: [0, 67, 0, 72, 0, 69, 0, 67, 0, 65, 0, 67, 0, 72, 0, 67, 0, 69, 0, 65, 0, 64, 0, 67, 0, 72, 0, 67, 0, 64, 0, 67],
  },
  underground: {
    bpm: 124,
    mel: [60, 63, 67, 63, 65, 63, 60, 58, 55, 58, 60, 63, 67, 70, 67, 63, 65, 63, 62, 60, 58, 55, 58, 60],
    bass: [36, 36, 43, 43, 41, 41, 36, 36, 31, 31, 36, 36, 43, 43, 39, 39, 41, 41, 38, 38, 36, 36, 34, 36],
    harm: [0, 55, 0, 58, 0, 55, 0, 51, 0, 55, 0, 58, 0, 63, 0, 58, 0, 55, 0, 51, 0, 50, 0, 55],
  },
  castle: {
    bpm: 92,
    mel: [62, 62, 65, 62, 69, 67, 65, 62, 60, 62, 65, 69, 67, 65, 62, 60],
    bass: [38, 38, 45, 45, 43, 43, 38, 38, 36, 36, 41, 41, 43, 43, 38, 36],
    harm: [0, 50, 0, 53, 0, 57, 0, 53, 0, 50, 0, 53, 0, 57, 0, 50],
  },
  night: {
    bpm: 118,
    mel: [67, 70, 74, 70, 72, 70, 67, 65, 63, 67, 70, 74, 77, 74, 70, 67],
    bass: [46, 46, 53, 53, 51, 51, 46, 46, 44, 44, 51, 51, 53, 53, 49, 46],
    harm: [0, 63, 0, 67, 0, 63, 0, 60, 0, 58, 0, 63, 0, 67, 0, 63],
  },
  star: {
    bpm: 186,
    mel: [72, 76, 79, 84, 79, 76, 81, 84, 79, 76, 74, 79, 76, 72, 76, 79],
    bass: [48, 55, 48, 55, 49, 56, 49, 56, 47, 54, 47, 54, 48, 55, 48, 55],
    harm: [76, 0, 79, 0, 77, 0, 81, 0, 74, 0, 77, 0, 76, 0, 79, 0],
  },
  null: {
    bpm: 150,
    mel: [61, 66, 61, 70, 63, 68, 62, 73, 61, 66, 58, 70, 64, 67, 61, 74],
    bass: [37, 37, 42, 42, 39, 39, 44, 44, 37, 36, 42, 41, 40, 39, 37, 36],
    harm: [0, 73, 0, 70, 0, 75, 0, 68, 0, 73, 0, 66, 0, 70, 0, 61],
  },
};

export class Chiptune {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private song: Song | null = null;
  private songId: MusicId | null = null;
  private step = 0;
  private next = 0;
  private masterV = 0.8;
  private musicV = 0.55;
  private sfxV = 0.8;
  private muted = false;
  pending: MusicId | null = null;

  unlock(): void {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx({ latencyHint: "interactive" });
      this.master = this.ctx.createGain();
      this.musicBus = this.ctx.createGain();
      this.sfxBus = this.ctx.createGain();
      this.musicBus.connect(this.master);
      this.sfxBus.connect(this.master);
      this.master.connect(this.ctx.destination);
      const samples = this.ctx.sampleRate * 0.4;
      this.noise = this.ctx.createBuffer(1, samples, this.ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < samples; i++) data[i] = Math.random() * 2 - 1;
      this.applyGains();
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    if (this.pending) {
      const id = this.pending;
      this.pending = null;
      this.playMusic(id);
    }
  }

  setVolumes(master: number, music: number, sfx: number, muted: boolean): void {
    this.masterV = master;
    this.musicV = music;
    this.sfxV = sfx;
    this.muted = muted;
    this.applyGains();
  }

  private curve(v: number): number {
    return Math.max(0, Math.min(1, v)) ** 2;
  }

  private applyGains(): void {
    if (!this.ctx || !this.master || !this.musicBus || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const m = this.muted ? 0 : this.curve(this.masterV);
    this.master.gain.setTargetAtTime(m, now, 0.03);
    this.musicBus.gain.setTargetAtTime(this.curve(this.musicV), now, 0.03);
    this.sfxBus.gain.setTargetAtTime(this.curve(this.sfxV), now, 0.03);
  }

  playMusic(id: MusicId): void {
    if (!this.ctx) {
      this.pending = id;
      return;
    }
    if (this.songId === id && this.song) return;
    this.songId = id;
    this.song = SONGS[id];
    this.step = 0;
    this.next = this.ctx.currentTime + 0.05;
  }

  stopMusic(): void {
    this.song = null;
    this.songId = null;
    this.pending = null;
  }

  update(): void {
    if (!this.ctx || !this.song || !this.musicBus) return;
    const look = 0.25;
    const beat = 60 / this.song.bpm / 2;
    while (this.next < this.ctx.currentTime + look) {
      const i = this.step % this.song.mel.length;
      this.voice(this.song.mel[i] ?? 0, this.next, beat * 0.92, "square", 0.07);
      this.voice(this.song.bass[i % this.song.bass.length] ?? 0, this.next, beat * 0.95, "triangle", 0.09);
      this.voice(this.song.harm[i % this.song.harm.length] ?? 0, this.next, beat * 0.8, "square", 0.035);
      this.next += beat;
      this.step += 1;
    }
  }

  private voice(note: number, time: number, dur: number, type: OscillatorType, gain: number): void {
    if (!this.ctx || !this.musicBus || note <= 0) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(midi(note), time);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(gain, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(g);
    g.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  private blip(freq: number, dur: number, type: OscillatorType, gain: number, slideTo?: number): void {
    if (!this.ctx || !this.sfxBus) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private burst(dur: number, gain: number): void {
    if (!this.ctx || !this.sfxBus || !this.noise) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 900;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxBus);
    src.start(t);
    src.stop(t + dur);
  }

  jump(): void {
    this.blip(320, 0.12, "square", 0.08, 640);
  }
  coin(): void {
    this.blip(988, 0.07, "square", 0.06);
    window.setTimeout(() => this.blip(1318, 0.12, "square", 0.06), 70);
  }
  stomp(): void {
    this.blip(180, 0.09, "square", 0.08, 70);
    this.burst(0.06, 0.05);
  }
  bump(): void {
    this.blip(140, 0.06, "square", 0.05, 80);
  }
  breakBrick(): void {
    this.burst(0.12, 0.1);
    this.blip(90, 0.1, "square", 0.05, 50);
  }
  power(): void {
    [523, 659, 784, 1046].forEach((f, i) => {
      window.setTimeout(() => this.blip(f, 0.12, "square", 0.06), i * 70);
    });
  }
  fire(): void {
    this.blip(720, 0.09, "square", 0.05, 240);
  }
  die(): void {
    [520, 440, 349, 262, 196].forEach((f, i) => {
      window.setTimeout(() => this.blip(f, 0.18, "square", 0.07), i * 110);
    });
  }
  kick(): void {
    this.blip(220, 0.08, "square", 0.07, 90);
  }
  oneUp(): void {
    [784, 988, 1318].forEach((f, i) => window.setTimeout(() => this.blip(f, 0.12, "square", 0.06), i * 90));
  }
  clear(): void {
    [523, 659, 784, 1046, 784, 1046].forEach((f, i) => {
      window.setTimeout(() => this.blip(f, 0.14, "square", 0.06), i * 120);
    });
  }
}

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function bake(map: Map<string, Texture>, key: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): void {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.imageSmoothingEnabled = false;
  draw(ctx);
  const texture = Texture.from(canvas);
  texture.source.scaleMode = "nearest";
  map.set(key, texture);
}

function drawTy(ctx: CanvasRenderingContext2D, form: "small" | "super" | "fire", frame: number, jump: boolean, skid: boolean): void {
  const hood = form === "fire" ? "#e06a22" : "#3178c6";
  const deep = form === "fire" ? "#8a3410" : "#173e78";
  const gold = "#f5c542";
  const ink = "#0e1428";
  const y0 = form === "small" ? 0 : 0;
  px(ctx, 4, y0 + 1, 8, 7, deep);
  px(ctx, 5, y0 + 2, 6, 5, hood);
  px(ctx, 5, y0 + 5, 6, 2, gold);
  px(ctx, 6, y0 + 5, 1, 1, ink);
  px(ctx, 9, y0 + 5, 1, 1, ink);
  const bodyY = form === "small" ? 8 : 10;
  const bodyH = form === "small" ? 5 : 14;
  px(ctx, 3, bodyY, 10, bodyH, hood);
  px(ctx, 4, bodyY + 1, 8, bodyH - 2, deep);
  px(ctx, 5, bodyY + Math.floor(bodyH * 0.45), 6, 2, gold);
  if (form !== "small") {
    px(ctx, 2, bodyY + 3, 2, 6, hood);
    px(ctx, 12, bodyY + 3, 2, 6, hood);
  }
  const foot = form === "small" ? 13 : 26;
  px(ctx, 0, foot, 16, form === "small" ? 3 : 6, "rgba(0,0,0,0)");
  const leg = deep;
  if (jump) {
    px(ctx, 3, foot, 4, 2, leg);
    px(ctx, 9, foot, 4, 2, leg);
  } else if (skid) {
    px(ctx, 5, foot, 3, 2, leg);
    px(ctx, 8, foot + 1, 4, 2, leg);
  } else if (frame === 1) {
    px(ctx, 2, foot, 4, 2, leg);
    px(ctx, 9, foot + 1, 4, 2, leg);
  } else if (frame === 2) {
    px(ctx, 4, foot + 1, 4, 2, leg);
    px(ctx, 10, foot, 4, 2, leg);
  } else {
    px(ctx, 4, foot, 3, 2, leg);
    px(ctx, 9, foot, 3, 2, leg);
  }
  if (form === "fire") px(ctx, 7, bodyY + 2, 2, 2, "#ffe08a");
}

function drawGround(ctx: CanvasRenderingContext2D, pal: Pal): void {
  px(ctx, 0, 0, 16, 16, pal.dirt);
  px(ctx, 0, 0, 16, 4, pal.top);
  px(ctx, 0, 4, 16, 1, pal.topDark);
  px(ctx, 2, 8, 2, 2, pal.pebble);
  px(ctx, 10, 11, 3, 1, pal.pebble);
  px(ctx, 6, 14, 2, 1, pal.pebble);
}

function drawBrick(ctx: CanvasRenderingContext2D, pal: Pal): void {
  px(ctx, 0, 0, 16, 16, pal.brick);
  px(ctx, 0, 0, 16, 1, pal.brickDark);
  px(ctx, 0, 7, 16, 1, pal.brickDark);
  px(ctx, 0, 8, 16, 1, "#00000022");
  px(ctx, 0, 15, 16, 1, pal.brickDark);
  px(ctx, 7, 1, 1, 6, pal.brickDark);
  px(ctx, 3, 9, 1, 6, pal.brickDark);
  px(ctx, 12, 9, 1, 6, pal.brickDark);
}

function drawQuestion(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, 16, 16, "#f5c542");
  px(ctx, 0, 0, 16, 1, "#a87810");
  px(ctx, 0, 15, 16, 1, "#a87810");
  px(ctx, 0, 0, 1, 16, "#a87810");
  px(ctx, 15, 0, 1, 16, "#a87810");
  px(ctx, 1, 1, 14, 1, "#ffe7a0");
  px(ctx, 1, 1, 1, 13, "#ffe7a0");
  const ink = "#6a4a08";
  px(ctx, 6, 3, 4, 1, ink);
  px(ctx, 5, 4, 1, 2, ink);
  px(ctx, 10, 4, 1, 2, ink);
  px(ctx, 8, 6, 2, 2, ink);
  px(ctx, 7, 8, 2, 1, ink);
  px(ctx, 7, 11, 2, 2, ink);
}

function drawUsed(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, 16, 16, "#c8b48a");
  px(ctx, 0, 0, 16, 1, "#8a7858");
  px(ctx, 0, 15, 16, 1, "#8a7858");
  px(ctx, 0, 0, 1, 16, "#8a7858");
  px(ctx, 15, 0, 1, 16, "#8a7858");
  px(ctx, 4, 7, 8, 2, "#8a7858");
}

function drawPipe(ctx: CanvasRenderingContext2D, pal: Pal, side: "l" | "r"): void {
  px(ctx, 0, 0, 16, 16, pal.pipe);
  if (side === "l") {
    px(ctx, 0, 0, 3, 16, pal.pipeHi);
    px(ctx, 13, 0, 3, 16, pal.pipeLo);
  } else {
    px(ctx, 0, 0, 3, 16, pal.pipeLo);
    px(ctx, 12, 0, 4, 16, pal.pipeHi);
  }
  px(ctx, 0, 0, 16, 3, side === "l" ? pal.pipeHi : pal.pipe);
  px(ctx, 0, 3, 16, 1, pal.pipeLo);
}

function drawPlatform(ctx: CanvasRenderingContext2D, pal: Pal): void {
  px(ctx, 0, 0, 16, 4, pal.top);
  px(ctx, 0, 4, 16, 2, pal.topDark);
  px(ctx, 2, 2, 2, 1, "#ffffff88");
}

function drawSpike(ctx: CanvasRenderingContext2D, pal: Pal, hot: boolean): void {
  px(ctx, 0, 6, 16, 10, hot ? "#7a1808" : pal.pipeLo);
  px(ctx, 0, 10, 16, 6, pal.spike);
  px(ctx, 1, 4, 4, 8, pal.spike);
  px(ctx, 6, 2, 4, 10, hot ? "#ffd060" : pal.spike);
  px(ctx, 11, 5, 4, 7, pal.spike);
}

function drawFlag(ctx: CanvasRenderingContext2D, cloth: boolean): void {
  px(ctx, 7, 0, 2, 16, "#f4f0e6");
  px(ctx, 6, 0, 1, 16, "#c8c2b4");
  if (cloth) {
    px(ctx, 9, 1, 6, 6, "#f5c542");
    px(ctx, 10, 2, 2, 2, "#3178c6");
    px(ctx, 13, 3, 1, 3, "#3178c6");
  }
}

function drawCastle(ctx: CanvasRenderingContext2D, pal: Pal): void {
  px(ctx, 0, 0, 16, 16, pal.castle);
  px(ctx, 0, 0, 4, 3, pal.brickDark);
  px(ctx, 6, 0, 4, 3, pal.brickDark);
  px(ctx, 12, 0, 4, 3, pal.brickDark);
  px(ctx, 2, 8, 3, 4, "#1a0c0c");
  px(ctx, 11, 8, 3, 4, "#1a0c0c");
}

function drawHard(ctx: CanvasRenderingContext2D, pal: Pal): void {
  px(ctx, 0, 0, 16, 16, pal.hard);
  px(ctx, 0, 0, 16, 1, pal.topDark);
  px(ctx, 0, 15, 16, 1, pal.topDark);
  px(ctx, 0, 0, 1, 16, pal.topDark);
  px(ctx, 15, 0, 1, 16, pal.topDark);
  px(ctx, 4, 4, 8, 8, pal.topDark);
  px(ctx, 6, 6, 4, 4, pal.hard);
}

function drawCoin(ctx: CanvasRenderingContext2D, frame: number): void {
  const w = [6, 4, 2, 4][frame] ?? 4;
  const x = 8 - Math.floor(w / 2);
  px(ctx, x, 2, w, 12, "#f5c542");
  px(ctx, x, 2, w, 2, "#ffe7a0");
  px(ctx, x, 12, w, 2, "#a87810");
}

export class AssetLoader {
  readonly textures = new Map<string, Texture>();
  readonly audio = new Chiptune();
  ready = false;

  init(): void {
    TextureStyle.defaultOptions.scaleMode = "nearest";
    for (const theme of THEMES) {
      const pal = PALS[theme];
      bake(this.textures, `${theme}-ground`, 16, 16, (ctx) => drawGround(ctx, pal));
      bake(this.textures, `${theme}-brick`, 16, 16, (ctx) => drawBrick(ctx, pal));
      bake(this.textures, `${theme}-question`, 16, 16, (ctx) => drawQuestion(ctx));
      bake(this.textures, `${theme}-used`, 16, 16, (ctx) => drawUsed(ctx));
      bake(this.textures, `${theme}-pipe-l`, 16, 16, (ctx) => drawPipe(ctx, pal, "l"));
      bake(this.textures, `${theme}-pipe-r`, 16, 16, (ctx) => drawPipe(ctx, pal, "r"));
      bake(this.textures, `${theme}-platform`, 16, 16, (ctx) => drawPlatform(ctx, pal));
      bake(this.textures, `${theme}-spike`, 16, 16, (ctx) => drawSpike(ctx, pal, theme === "volcano" || theme === "castle"));
      bake(this.textures, `${theme}-flag`, 16, 16, (ctx) => drawFlag(ctx, false));
      bake(this.textures, `${theme}-flagtop`, 16, 16, (ctx) => drawFlag(ctx, true));
      bake(this.textures, `${theme}-castle`, 16, 16, (ctx) => drawCastle(ctx, pal));
      bake(this.textures, `${theme}-hard`, 16, 16, (ctx) => drawHard(ctx, pal));
    }
    for (let i = 0; i < 4; i++) bake(this.textures, `coin-${i}`, 16, 16, (ctx) => drawCoin(ctx, i));
    for (const form of ["small", "super", "fire"] as const) {
      const h = form === "small" ? 16 : 32;
      for (const frame of [0, 1, 2]) {
        bake(this.textures, `ty-${form}-${frame}`, 16, h, (ctx) => drawTy(ctx, form, frame, false, false));
      }
      bake(this.textures, `ty-${form}-jump`, 16, h, (ctx) => drawTy(ctx, form, 0, true, false));
      bake(this.textures, `ty-${form}-skid`, 16, h, (ctx) => drawTy(ctx, form, 0, false, true));
    }
    bake(this.textures, "ty-dead", 16, 16, (ctx) => {
      px(ctx, 4, 4, 8, 7, "#173e78");
      px(ctx, 5, 5, 6, 5, "#3178c6");
      px(ctx, 6, 7, 1, 1, "#f5c542");
      px(ctx, 9, 7, 1, 1, "#f5c542");
      px(ctx, 3, 12, 10, 3, "#173e78");
    });
    bake(this.textures, "gloob-0", 16, 16, (ctx) => {
      px(ctx, 3, 4, 10, 8, "#5a2ea8");
      px(ctx, 2, 6, 12, 6, "#7a45d0");
      px(ctx, 4, 6, 3, 3, "#f6f1e7");
      px(ctx, 9, 6, 3, 3, "#f6f1e7");
      px(ctx, 5, 7, 1, 2, "#0e1428");
      px(ctx, 10, 7, 1, 2, "#0e1428");
      px(ctx, 4, 13, 3, 2, "#3a1c70");
      px(ctx, 9, 13, 3, 2, "#3a1c70");
    });
    bake(this.textures, "gloob-1", 16, 16, (ctx) => {
      px(ctx, 3, 5, 10, 8, "#5a2ea8");
      px(ctx, 2, 7, 12, 6, "#7a45d0");
      px(ctx, 4, 7, 3, 3, "#f6f1e7");
      px(ctx, 9, 7, 3, 3, "#f6f1e7");
      px(ctx, 6, 8, 1, 2, "#0e1428");
      px(ctx, 10, 8, 1, 2, "#0e1428");
      px(ctx, 3, 14, 4, 2, "#3a1c70");
      px(ctx, 10, 13, 3, 2, "#3a1c70");
    });
    bake(this.textures, "gloob-flat", 16, 8, (ctx) => {
      px(ctx, 2, 2, 12, 5, "#7a45d0");
      px(ctx, 4, 3, 2, 2, "#f6f1e7");
      px(ctx, 10, 3, 2, 2, "#f6f1e7");
    });
    bake(this.textures, "shell-0", 16, 16, (ctx) => {
      px(ctx, 3, 3, 10, 6, "#1f8a62");
      px(ctx, 2, 5, 12, 5, "#146848");
      px(ctx, 4, 8, 8, 4, "#f0d090");
      px(ctx, 5, 6, 2, 2, "#062818");
      px(ctx, 9, 6, 2, 2, "#062818");
      px(ctx, 3, 13, 3, 2, "#f0d090");
      px(ctx, 10, 13, 3, 2, "#f0d090");
    });
    bake(this.textures, "shell-1", 16, 16, (ctx) => {
      px(ctx, 3, 4, 10, 6, "#1f8a62");
      px(ctx, 2, 6, 12, 5, "#146848");
      px(ctx, 4, 9, 8, 4, "#f0d090");
      px(ctx, 5, 7, 2, 2, "#062818");
      px(ctx, 9, 7, 2, 2, "#062818");
      px(ctx, 2, 14, 4, 2, "#f0d090");
      px(ctx, 10, 13, 4, 2, "#f0d090");
    });
    bake(this.textures, "shell-hide", 16, 12, (ctx) => {
      px(ctx, 2, 2, 12, 8, "#1f8a62");
      px(ctx, 4, 4, 8, 4, "#146848");
      px(ctx, 6, 5, 4, 2, "#8ae0b0");
    });
    bake(this.textures, "snap-0", 16, 16, (ctx) => {
      px(ctx, 3, 2, 10, 12, "#e23d6a");
      px(ctx, 4, 4, 8, 8, "#ff8aaa");
      px(ctx, 5, 8, 2, 3, "#f6f1e7");
      px(ctx, 9, 8, 2, 3, "#f6f1e7");
      px(ctx, 7, 9, 2, 2, "#0e1428");
    });
    bake(this.textures, "snap-1", 16, 16, (ctx) => {
      px(ctx, 3, 4, 10, 10, "#e23d6a");
      px(ctx, 5, 6, 6, 6, "#ff8aaa");
      px(ctx, 6, 8, 4, 2, "#f6f1e7");
    });
    bake(this.textures, "fly-0", 16, 16, (ctx) => {
      px(ctx, 1, 6, 5, 3, "#c9a0ff");
      px(ctx, 10, 6, 5, 3, "#c9a0ff");
      px(ctx, 5, 5, 6, 6, "#6a3ec0");
      px(ctx, 6, 6, 1, 1, "#f6f1e7");
      px(ctx, 9, 6, 1, 1, "#f6f1e7");
    });
    bake(this.textures, "fly-1", 16, 16, (ctx) => {
      px(ctx, 0, 3, 5, 3, "#c9a0ff");
      px(ctx, 11, 3, 5, 3, "#c9a0ff");
      px(ctx, 5, 6, 6, 6, "#6a3ec0");
      px(ctx, 6, 7, 1, 1, "#f6f1e7");
      px(ctx, 9, 7, 1, 1, "#f6f1e7");
    });
    bake(this.textures, "boss-0", 32, 32, (ctx) => {
      px(ctx, 6, 2, 20, 6, "#f5c542");
      px(ctx, 4, 6, 4, 4, "#f5c542");
      px(ctx, 14, 6, 4, 4, "#f5c542");
      px(ctx, 24, 6, 4, 4, "#f5c542");
      px(ctx, 6, 8, 20, 16, "#c0392b");
      px(ctx, 8, 10, 16, 10, "#7a1c16");
      px(ctx, 9, 12, 4, 3, "#f6f1e7");
      px(ctx, 18, 12, 4, 3, "#f6f1e7");
      px(ctx, 10, 13, 2, 2, "#0e1428");
      px(ctx, 19, 13, 2, 2, "#0e1428");
      px(ctx, 12, 18, 8, 2, "#f5c542");
      px(ctx, 8, 24, 6, 6, "#7a1c16");
      px(ctx, 18, 24, 6, 6, "#7a1c16");
    });
    bake(this.textures, "boss-1", 32, 32, (ctx) => {
      px(ctx, 6, 1, 20, 6, "#f5c542");
      px(ctx, 4, 5, 4, 4, "#f5c542");
      px(ctx, 14, 5, 4, 4, "#f5c542");
      px(ctx, 24, 5, 4, 4, "#f5c542");
      px(ctx, 6, 8, 20, 16, "#e23d3d");
      px(ctx, 8, 10, 16, 10, "#7a1c16");
      px(ctx, 9, 12, 4, 3, "#f6f1e7");
      px(ctx, 18, 12, 4, 3, "#f6f1e7");
      px(ctx, 11, 13, 2, 2, "#0e1428");
      px(ctx, 20, 13, 2, 2, "#0e1428");
      px(ctx, 13, 18, 6, 3, "#0e1428");
      px(ctx, 7, 25, 6, 6, "#7a1c16");
      px(ctx, 19, 23, 6, 6, "#7a1c16");
    });
    bake(this.textures, "byte", 16, 16, (ctx) => {
      px(ctx, 3, 3, 10, 10, "#f5c542");
      px(ctx, 4, 4, 8, 8, "#3178c6");
      px(ctx, 6, 6, 4, 2, "#f6f1e7");
      px(ctx, 7, 8, 2, 2, "#f6f1e7");
    });
    bake(this.textures, "spark", 16, 16, (ctx) => {
      px(ctx, 7, 1, 2, 14, "#f6f1e7");
      px(ctx, 1, 7, 14, 2, "#f6f1e7");
      px(ctx, 4, 4, 8, 8, "#7ec8ff");
      px(ctx, 6, 6, 4, 4, "#f5c542");
    });
    bake(this.textures, "star", 16, 16, (ctx) => {
      px(ctx, 7, 1, 2, 14, "#f5c542");
      px(ctx, 1, 7, 14, 2, "#f5c542");
      px(ctx, 4, 4, 8, 8, "#ffe38a");
      px(ctx, 6, 6, 4, 4, "#fff");
    });
    bake(this.textures, "life", 16, 16, (ctx) => {
      px(ctx, 3, 3, 10, 10, "#3ecf6e");
      px(ctx, 7, 5, 2, 6, "#f6f1e7");
      px(ctx, 5, 7, 6, 2, "#f6f1e7");
    });
    bake(this.textures, "fireball", 8, 8, (ctx) => {
      px(ctx, 1, 1, 6, 6, "#ff8a2a");
      px(ctx, 2, 2, 3, 3, "#ffe08a");
    });
    bake(this.textures, "debris", 8, 8, (ctx) => {
      px(ctx, 1, 1, 6, 6, "#c84b31");
      px(ctx, 0, 3, 8, 1, "#6a2418");
    });
    bake(this.textures, "orb", 8, 8, (ctx) => {
      px(ctx, 1, 1, 6, 6, "#ff5a7a");
      px(ctx, 3, 2, 2, 2, "#fff");
    });
    bake(this.textures, "cloud", 32, 16, (ctx) => {
      px(ctx, 6, 6, 20, 6, "#ffffff");
      px(ctx, 4, 8, 8, 5, "#ffffff");
      px(ctx, 16, 4, 10, 8, "#ffffff");
      px(ctx, 8, 7, 6, 3, "#e7eef8");
    });
    bake(this.textures, "bush", 16, 16, (ctx) => {
      px(ctx, 2, 8, 12, 8, "#2e8a32");
      px(ctx, 4, 5, 8, 6, "#46b040");
      px(ctx, 6, 3, 4, 4, "#67d050");
    });
    bake(this.textures, "hill", 32, 16, (ctx) => {
      px(ctx, 4, 8, 24, 8, "#3a8f3a");
      px(ctx, 8, 4, 16, 6, "#4aaa42");
      px(ctx, 12, 1, 8, 5, "#67c858");
    });
    this.ready = true;
  }

  get(name: string): Texture {
    return this.textures.get(name) ?? Texture.EMPTY;
  }
}

import { Application, Container, Graphics, Sprite } from "pixi.js";
import { AssetLoader, THEME_SKY } from "@/game/core/AssetLoader";
import { GameLoop } from "@/game/core/GameLoop";
import { Input } from "@/game/core/Input";
import { Item, itemForBlock } from "@/game/entities/Block";
import { Enemy } from "@/game/entities/Enemy";
import { Player } from "@/game/entities/Player";
import { moveBody, overlap, SpatialHash, type TileWorld } from "@/game/physics/Collision";
import {
  isHidden,
  isQuery,
  isSolid,
  STOMP_BOUNCE,
  T,
  TILE,
  VIEW_H,
} from "@/game/physics/Constants";
import { DEFAULT_CHEATS, DEFAULT_SETTINGS, type Cheats, type FormId, type Settings, type SpawnKind } from "@/game/types";
import { CheatMenu } from "@/game/ui/CheatMenu";
import { HUD } from "@/game/ui/HUD";
import { FlowScreens, MainMenu } from "@/game/ui/MainMenu";
import { SettingsMenu } from "@/game/ui/SettingsMenu";
import { Camera } from "@/game/world/Camera";
import {
  appendEndless,
  loadLevel,
  makeTileAccess,
  spawnPlayerXY,
  stampFlag,
  type LevelData,
} from "@/game/world/LevelLoader";
import { nextLevelId } from "@/game/world/levelScripts";

type Phase = "menu" | "card" | "play" | "pause" | "dead" | "clear" | "gameover" | "ending";

interface LoadOpts {
  keep?: boolean;
  form?: FormId;
}

const BEST_KEY = "stb-best-score";
const SETTINGS_KEY = "stb-settings-v1";

function loadSettings(): Settings {
  const settings: Settings = {
    ...DEFAULT_SETTINGS,
    binds: {
      left: [...DEFAULT_SETTINGS.binds.left],
      right: [...DEFAULT_SETTINGS.binds.right],
      down: [...DEFAULT_SETTINGS.binds.down],
      jump: [...DEFAULT_SETTINGS.binds.jump],
      run: [...DEFAULT_SETTINGS.binds.run],
      pause: [...DEFAULT_SETTINGS.binds.pause],
      cheat: [...DEFAULT_SETTINGS.binds.cheat],
    },
  };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return settings;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return settings;
    const rec = parsed as Partial<Settings>;
    if (rec.fpsCap === 0 || rec.fpsCap === 60 || rec.fpsCap === 120 || rec.fpsCap === 144 || rec.fpsCap === 165) {
      settings.fpsCap = rec.fpsCap;
    }
    if (typeof rec.master === "number") settings.master = rec.master;
    if (typeof rec.music === "number") settings.music = rec.music;
    if (typeof rec.sfx === "number") settings.sfx = rec.sfx;
    if (typeof rec.muted === "boolean") settings.muted = rec.muted;
    if (rec.aspect === "4:3" || rec.aspect === "16:9" || rec.aspect === "21:9") settings.aspect = rec.aspect;
    if (typeof rec.crt === "boolean") settings.crt = rec.crt;
    if (typeof rec.integerScale === "boolean") settings.integerScale = rec.integerScale;
    if (rec.binds && typeof rec.binds === "object") {
      for (const key of Object.keys(settings.binds) as (keyof Settings["binds"])[]) {
        const value = rec.binds[key];
        if (Array.isArray(value) && value.every((item) => typeof item === "string")) settings.binds[key] = value;
      }
    }
  } catch {
    /* keep defaults */
  }
  return settings;
}

export class Engine {
  readonly input = new Input();
  readonly player = new Player();
  private readonly loop = new GameLoop();
  private readonly assets = new AssetLoader();
  private readonly camera = new Camera();
  private readonly hash = new SpatialHash<Enemy>();
  private readonly near: Enemy[] = [];
  private app: Application | null = null;
  private host: HTMLElement | null = null;
  private stageEl: HTMLElement | null = null;
  private detachInput: (() => void) | null = null;
  private resizeObs: ResizeObserver | null = null;
  private settings: Settings = loadSettings();
  private cheats: Cheats = { ...DEFAULT_CHEATS };
  private menu!: MainMenu;
  private settingsMenu!: SettingsMenu;
  private cheatsMenu!: CheatMenu;
  private hud!: HUD;
  private flow!: FlowScreens;
  private level: LevelData | null = null;
  private access: ReturnType<typeof makeTileAccess> | null = null;
  private items: Item[] = [];
  private phase: Phase = "menu";
  private score = 0;
  private coins = 0;
  private lives = 3;
  private timeLeft = 400;
  private cardT = 0;
  private deadT = 0;
  private walkT = 0;
  private bonusArmed = false;
  private shellCombo = 0;
  private maxTile = 0;
  private clock = 0;
  private bumps = new Map<string, number>();
  private brickCoins = new Map<string, number>();
  private tileSprites = new Map<string, Sprite>();
  private enemySprites = new Map<number, Sprite>();
  private itemSprites = new Map<number, Sprite>();
  private decorSprites: Sprite[] = [];
  private playerSprite: Sprite | null = null;
  private debug: Graphics | null = null;
  private worldLayer: Container | null = null;
  private reduced = false;
  private booted = false;

  async mount(host: HTMLElement): Promise<void> {
    this.host = host;
    host.replaceChildren();
    this.stageEl = document.createElement("div");
    this.stageEl.className = "stb-stage";
    host.appendChild(this.stageEl);
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.assets.init();
    this.input.binds = this.settings.binds;
    this.camera.setAspect(this.settings.aspect);
    this.app = new Application();
    const base = {
      width: this.camera.viewW,
      height: this.camera.viewH,
      background: THEME_SKY.meadow,
      antialias: false,
      roundPixels: true,
      resolution: 1,
      autoDensity: false,
      autoStart: false,
    };
    try {
      await this.app.init({ ...base, preference: "webgl" });
    } catch {
      this.app = new Application();
      await this.app.init({ ...base, preference: "canvas" });
    }
    this.app.ticker.stop();
    this.stageEl.appendChild(this.app.canvas);
    this.worldLayer = new Container();
    this.app.stage.addChild(this.worldLayer);
    this.debug = new Graphics();
    this.app.stage.addChild(this.debug);
    this.playerSprite = new Sprite(this.assets.get("ty-small-0"));
    this.playerSprite.roundPixels = true;
    this.playerSprite.anchor.set(0.5, 1);
    this.app.stage.addChild(this.playerSprite);

    this.hud = new HUD(this.stageEl);
    host.appendChild(this.hud.touch);
    this.hud.onTouch = (code, down) => this.input.holdTouch(code, down);
    this.flow = new FlowScreens(host);
    this.menu = new MainMenu(host);
    this.settingsMenu = new SettingsMenu(host, this.settings, this.input);
    this.cheatsMenu = new CheatMenu(host, this.cheats);
    this.menu.setBest(Number(localStorage.getItem(BEST_KEY) ?? "0") || 0);
    this.menu.onPlay = (id) => this.startRun(id);
    this.menu.onSettings = () => this.settingsMenu.show();
    this.flow.onResume = () => this.resume();
    this.flow.onSettings = () => this.settingsMenu.show();
    this.flow.onMenu = () => this.showMenu();
    this.flow.onRetry = () => {
      this.lives = 3;
      this.flow.over.hidden = true;
      if (this.level) this.load(this.level.id, { keep: true, form: "small" });
    };
    this.settingsMenu.onClose = () => this.settingsMenu.hide();
    this.settingsMenu.onChange = () => this.applySettings();
    this.cheatsMenu.onChange = () => {
      this.loop.timeScale = this.cheats.timeScale;
      if (!this.cheats.infiniteStar && this.player.star > 15) this.player.star = 0;
    };
    this.cheatsMenu.onForm = (form) => {
      if (this.phase === "play" || this.phase === "pause" || this.phase === "card") this.player.setForm(form);
    };
    this.cheatsMenu.onWarp = (id) => {
      if (this.phase === "menu") this.startRun(id);
      else this.load(id, { keep: true });
    };

    this.detachInput = this.input.attach(host);
    this.app.canvas.addEventListener("pointerdown", this.onCanvas);
    this.resizeObs = new ResizeObserver(() => this.layout());
    this.resizeObs.observe(host);
    this.layout();
    this.applySettings();
    this.loop.onBegin = () => this.beginFrame();
    this.loop.onFixed = (dt) => this.step(dt);
    this.loop.onRender = (alpha) => this.draw(alpha);
    this.loop.start();
    this.showMenu();
    this.booted = true;
    this.installProbe();
    const params = new URLSearchParams(window.location.search);
    if (params.get("qa") === "1") this.startRun("1-1");
    const unlock = () => this.assets.audio.unlock();
    host.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
  }

  destroy(): void {
    this.loop.stop();
    this.resizeObs?.disconnect();
    this.detachInput?.();
    this.app?.canvas.removeEventListener("pointerdown", this.onCanvas);
    this.app?.destroy(true);
    this.app = null;
    if (this.host) this.host.replaceChildren();
    delete window.__controlsTest;
  }

  private installProbe(): void {
    window.__controlsTest = {
      getYaw: () => (this.player.facing >= 0 ? 0 : Math.PI),
      getSpeed: () => this.player.vx,
      getX: () => this.player.x,
      setKeys: (codes: string[]) => this.input.setQa(codes),
      debug: () => ({
        x: this.player.x,
        y: this.player.y,
        vx: this.player.vx,
        vy: this.player.vy,
        mode: this.player.mode,
        grounded: this.player.grounded,
        left: this.input.frame.left,
        right: this.input.frame.right,
      }),
    };
  }

  private onCanvas = (event: PointerEvent): void => {
    if (!this.cheats.spawn || !this.level || !this.app) return;
    if (this.phase !== "play") return;
    const rect = this.app.canvas.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const x = ((event.clientX - rect.left) / rect.width) * this.camera.viewW + this.camera.x;
    const y = ((event.clientY - rect.top) / rect.height) * this.camera.viewH;
    this.spawnKind(this.cheats.spawn, x, y);
  };

  private showMenu(): void {
    this.phase = "menu";
    this.loop.paused = true;
    this.level = null;
    this.menu.setBest(Number(localStorage.getItem(BEST_KEY) ?? "0") || 0);
    this.menu.show();
    this.settingsMenu.hide();
    this.cheatsMenu.hide();
    this.flow.pause.hidden = true;
    this.flow.over.hidden = true;
    this.flow.ending.hidden = true;
    this.flow.hideCard();
    this.hud.setPlayChrome(false);
    this.host?.classList.remove("is-playing");
    this.assets.audio.playMusic("title");
    if (this.stageEl) this.stageEl.hidden = true;
  }

  private startRun(id: string): void {
    this.score = 0;
    this.coins = 0;
    this.lives = 3;
    this.load(id, { form: "small" });
  }

  private load(id: string, opts: LoadOpts = {}): void {
    const keep = opts.keep === true;
    const form = opts.form ?? (keep ? this.player.form : "small");
    if (!keep) {
      this.score = 0;
      this.coins = 0;
      this.lives = 3;
    }
    this.clearSprites();
    this.level = loadLevel(id);
    this.access = makeTileAccess(this.level);
    this.items = [];
    this.bumps.clear();
    this.brickCoins.clear();
    this.shellCombo = 0;
    this.maxTile = 0;
    this.bonusArmed = false;
    this.walkT = 0;
    const spawn = spawnPlayerXY(this.level);
    this.player.x = spawn.x;
    this.player.y = spawn.y;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.mode = "card";
    this.player.star = this.cheats.infiniteStar ? 99 : 0;
    this.player.invuln = 0;
    this.player.setForm(form);
    this.player.capture();
    this.camera.x = 0;
    this.timeLeft = this.level.time;
    this.phase = "card";
    this.cardT = 1.05;
    this.starTheme = this.player.star > 0;
    this.loop.paused = false;
    this.menu.hide();
    this.flow.pause.hidden = true;
    this.flow.over.hidden = true;
    this.flow.ending.hidden = true;
    this.flow.showCard(this.level.id, this.level.name);
    this.hud.setPlayChrome(true);
    this.host?.classList.add("is-playing");
    if (this.stageEl) this.stageEl.hidden = false;
    this.layout();
    const music = this.player.star > 0 ? "star" : this.level.music;
    this.assets.audio.playMusic(music);
  }

  private applySettings(): void {
    this.loop.fpsCap = this.settings.fpsCap;
    this.input.binds = this.settings.binds;
    this.camera.setAspect(this.settings.aspect);
    this.assets.audio.setVolumes(this.settings.master, this.settings.music, this.settings.sfx, this.settings.muted);
    this.host?.classList.toggle("is-crt", this.settings.crt);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
    this.layout();
  }

  private layout(): void {
    if (!this.host || !this.stageEl || !this.app) return;
    const bounds = this.host.getBoundingClientRect();
    const w = this.camera.viewW;
    const h = this.camera.viewH;
    let scale = Math.min(bounds.width / w, bounds.height / h);
    if (this.settings.integerScale) scale = Math.floor(scale);
    if (scale < 1) scale = Math.min(bounds.width / w, bounds.height / h);
    if (!Number.isFinite(scale) || scale <= 0) scale = 1;
    this.stageEl.style.width = `${Math.floor(w * scale)}px`;
    this.stageEl.style.height = `${Math.floor(h * scale)}px`;
    if (this.app.renderer.width !== w || this.app.renderer.height !== h) this.app.renderer.resize(w, h);
    this.app.canvas.style.width = "100%";
    this.app.canvas.style.height = "100%";
  }

  private beginFrame(): void {
    this.input.beginFrame();
    this.loop.timeScale = this.cheats.timeScale;
    const frame = this.input.frame;
    if (frame.cheatPressed && this.phase !== "menu" && this.phase !== "gameover" && this.phase !== "ending") {
      this.cheatsMenu.toggle();
    }
    if (frame.pausePressed && this.input.capture === null) {
      if (!this.settingsMenu.el.hidden) {
        this.settingsMenu.hide();
        return;
      }
      if (this.phase === "play" || this.phase === "clear") this.pause();
      else if (this.phase === "pause") this.resume();
    }
  }

  private pause(): void {
    this.phase = "pause";
    this.loop.paused = true;
    this.flow.pause.hidden = false;
  }

  private resume(): void {
    this.flow.pause.hidden = true;
    this.settingsMenu.hide();
    this.phase = this.player.mode === "play" || this.player.mode === "card" ? "play" : "clear";
    if (this.player.mode === "card") this.phase = "card";
    if (this.player.mode === "pole" || this.player.mode === "walk" || this.player.mode === "bonus") this.phase = "clear";
    if (this.player.mode === "play") this.phase = "play";
    this.loop.paused = false;
  }

  private step(dt: number): void {
    if (!this.booted) return;
    if (this.phase === "menu" || this.phase === "pause" || this.phase === "gameover" || this.phase === "ending") return;
    const level = this.level;
    const access = this.access;
    if (!level || !access) return;
    this.clock += dt;
    for (const [key, value] of this.bumps) {
      const next = value - dt * 28;
      if (next <= 0) this.bumps.delete(key);
      else this.bumps.set(key, next);
    }

    if (this.phase === "card") {
      this.cardT -= dt;
      if (this.cardT <= 0) {
        this.phase = "play";
        this.player.mode = "play";
        this.flow.hideCard();
      }
      return;
    }

    this.player.capture();
    for (const enemy of level.enemies) enemy.capture();
    for (const item of this.items) item.capture();

    const world: TileWorld = access;
    const action = this.player.step(this.input.frame, dt, this.cheats, level.grip, level.grav);
    if (action.jumped) this.assets.audio.jump();
    if (this.player.mode === "grow") return;

    if (this.phase === "dead") {
      this.deadT -= dt;
      if (this.player.y > VIEW_H + 80) this.player.vy = Math.min(this.player.vy, 40);
      if (this.deadT <= 0) this.afterDeath();
      return;
    }

    if (action.shoot) this.tryFire();

    if (this.phase === "clear") {
      this.stepClear(dt, world);
      return;
    }

    if (!this.player.noclip && (this.player.mode === "play" || this.player.mode === "pole" || this.player.mode === "walk")) {
      const res = moveBody(this.player, world, dt, true);
      if (res.hitCeiling) this.bonk(res.ceilY);
      if (res.hazard) {
        this.die();
        return;
      }
    }
    if (this.player.x < 0 && !this.player.noclip) {
      this.player.x = 0;
      this.player.vx = Math.max(0, this.player.vx);
    }
    const maxX = level.width * TILE - this.player.w;
    if (this.player.x > maxX && !this.player.noclip) {
      this.player.x = maxX;
      this.player.vx = Math.min(0, this.player.vx);
    }
    if (!this.player.noclip && this.player.y > VIEW_H + 16) {
      this.die();
      return;
    }

    if (this.player.star > 0 && this.assets.audio) {
      /* music switched below */
    }
    this.syncStarMusic();

    const viewRight = this.camera.x + this.camera.viewW + 24;
    for (const enemy of level.enemies) {
      if (enemy.dead) continue;
      if (!enemy.active) {
        if (enemy.x < viewRight && enemy.x > this.camera.x - 8) enemy.active = true;
        else continue;
      }
      if (enemy.kind !== "boss" && enemy.kind !== "snapjaw" && enemy.x < this.camera.x - 64) {
        enemy.dead = true;
        continue;
      }
      if (enemy.kind === "snapjaw" || enemy.kind === "orb" || enemy.state === "dead") enemy.step(dt, world, this.player.x);
      else {
        enemy.step(dt, world, this.player.x);
        const res = moveBody(enemy, world, dt, false);
        if (res.hitWall && enemy.state !== "shell") enemy.dir *= -1;
        if (enemy.y > VIEW_H + 32) enemy.dead = true;
      }
      if (enemy.kind === "boss" && enemy.timer < 0.4 && enemy.grounded && Math.random() < dt * 0.9) {
        this.spitOrb(enemy);
        enemy.timer = 1.8;
      }
    }

    this.fight();
    this.stepItems(dt, world);
    this.collectCoins();
    if (this.tryWarp()) return;
    this.tryFlag();

    if (level.endless) {
      const tile = Math.floor(this.player.x / TILE);
      if (tile > this.maxTile) {
        this.score += (tile - this.maxTile) * 10;
        this.maxTile = tile;
      }
      if (this.player.x > (level.width - 36) * TILE) appendEndless(level);
    } else if (level.time > 0 && this.phase === "play") {
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.die();
      }
    }

    level.enemies = level.enemies.filter((enemy) => !enemy.dead);
    this.items = this.items.filter((item) => !item.dead);
  }

  private stepClear(dt: number, world: TileWorld): void {
    if (this.player.mode === "pole" || this.player.mode === "walk") {
      moveBody(this.player, world, dt, true);
      if (this.player.mode === "pole" && this.player.grounded) {
        this.player.mode = "walk";
        this.walkT = 0;
      }
      if (this.player.mode === "walk") {
        this.walkT += dt;
        if (this.walkT > 1.05) this.beginBonus();
      }
    } else if (this.player.mode === "bonus") {
      if (!this.level?.endless && this.timeLeft > 0 && (this.level?.time ?? 0) > 0) {
        const drop = Math.min(this.timeLeft, dt * 100);
        this.timeLeft -= drop;
        this.score += Math.floor(drop * 50);
      } else if (!this.bonusArmed) {
        this.bonusArmed = true;
        this.walkT = 0.45;
      } else {
        this.walkT -= dt;
        if (this.walkT <= 0) this.advance();
      }
    }
  }

  private beginBonus(): void {
    this.player.mode = "bonus";
    this.player.vx = 0;
    this.bonusArmed = false;
    this.assets.audio.stopMusic();
    this.assets.audio.clear();
  }

  private advance(): void {
    if (!this.level) return;
    this.rememberBest();
    const next = nextLevelId(this.level.id);
    if (!next) {
      this.phase = "ending";
      this.loop.paused = true;
      this.flow.showEnding(this.score);
      this.hud.setPlayChrome(false);
      return;
    }
    this.load(next, { keep: true });
  }

  private afterDeath(): void {
    if (!this.level) return;
    if (this.lives <= 0 && !this.cheats.infiniteLives) {
      this.phase = "gameover";
      this.loop.paused = true;
      this.rememberBest();
      this.flow.showOver(this.score);
      this.hud.setPlayChrome(false);
      if (this.stageEl) this.stageEl.hidden = true;
      return;
    }
    this.load(this.level.id, { keep: true, form: "small" });
  }

  private die(): void {
    if (this.player.mode === "dead" || this.phase === "dead" || this.phase === "clear") return;
    if (this.player.noclip) return;
    this.player.mode = "dead";
    this.player.vy = -280;
    this.player.vx = 0;
    this.phase = "dead";
    this.deadT = 1.35;
    if (!this.cheats.infiniteLives) this.lives -= 1;
    this.assets.audio.stopMusic();
    this.assets.audio.die();
    if (!this.reduced) this.camera.bump();
  }

  private hurt(): void {
    if (this.player.mode !== "play" || this.player.noclip) return;
    if (this.player.star > 0 || this.player.invuln > 0) return;
    if (this.player.form !== "small") {
      this.player.setForm("small");
      this.player.invuln = 2;
      this.player.vy = -160;
      this.assets.audio.bump();
      if (!this.reduced) this.camera.bump();
      return;
    }
    this.die();
  }

  private tryFire(): void {
    const live = this.items.some((item) => item.kind === "fireball" && !item.dead) 
      ? this.items.filter((item) => item.kind === "fireball" && !item.dead).length
      : 0;
    if (live >= 2) return;
    const ball = new Item("fireball", this.player.x + (this.player.facing > 0 ? this.player.w : -6), this.player.y + 6);
    ball.vx = this.player.facing * 220;
    ball.vy = 30;
    this.items.push(ball);
    this.player.fireCd = 0.22;
    this.assets.audio.fire();
  }

  private bonk(ty: number): void {
    if (!this.access || ty < 0) return;
    const x0 = Math.floor((this.player.x + 1) / TILE);
    const x1 = Math.floor((this.player.x + this.player.w - 1) / TILE);
    for (let tx = x0; tx <= x1; tx++) this.hitBlock(tx, ty);
  }

  private hitBlock(tx: number, ty: number): void {
    if (!this.access) return;
    const id = this.access.tile(tx, ty);
    const key = `${tx},${ty}`;
    if (isQuery(id) || isHidden(id)) {
      const kind = itemForBlock(id);
      this.access.setTile(tx, ty, T.USED);
      this.bumps.set(key, 10);
      if (kind === "coin") this.awardCoin(tx, ty);
      else if (kind === "byte" || kind === "star" || kind === "life") this.spawnItem(kind, tx * TILE + 1, ty * TILE);
      this.assets.audio.bump();
      return;
    }
    if (id === T.BRICK_COIN) {
      this.bumps.set(key, 8);
      const left = (this.brickCoins.get(key) ?? 10) - 1;
      this.brickCoins.set(key, left);
      this.awardCoin(tx, ty);
      if (left <= 0) this.access.setTile(tx, ty, T.USED);
      return;
    }
    if (id === T.BRICK) {
      this.bumps.set(key, 8);
      if (this.player.form !== "small") {
        this.access.setTile(tx, ty, T.EMPTY);
        this.burst(tx, ty);
        this.score += 50;
        this.assets.audio.breakBrick();
        if (!this.reduced) this.camera.bump();
      } else this.assets.audio.bump();
    }
  }

  private awardCoin(tx: number, ty: number): void {
    this.coins += 1;
    this.score += 200;
    const pop = new Item("coinpop", tx * TILE, ty * TILE - 10);
    pop.vy = -70;
    this.items.push(pop);
    this.assets.audio.coin();
    if (this.coins >= 100) {
      this.coins = 0;
      this.lives += 1;
      this.assets.audio.oneUp();
    }
  }

  private spawnItem(kind: "byte" | "star" | "life", x: number, y: number): void {
    const item = new Item(kind, x, y);
    item.emerging = 0.36;
    this.items.push(item);
  }

  private burst(tx: number, ty: number): void {
    for (const vx of [-80, 80, -40, 40]) {
      const bit = new Item("debris", tx * TILE + 4, ty * TILE);
      bit.vx = vx;
      bit.vy = -160 - Math.random() * 40;
      this.items.push(bit);
    }
  }

  private spawnKind(kind: SpawnKind, x: number, y: number): void {
    if (!this.level) return;
    if (kind === "gloob" || kind === "sheller" || kind === "flyer") {
      const enemy = new Enemy(kind, x, y);
      enemy.active = true;
      this.level.enemies.push(enemy);
      return;
    }
    const map = { byte: "byte", spark: "spark", star: "star", life: "life" } as const;
    const item = new Item(map[kind], x, y);
    if (kind === "byte" || kind === "life") item.vx = 48;
    if (kind === "star") item.vx = 70;
    this.items.push(item);
  }

  private spitOrb(boss: Enemy): void {
    if (!this.level) return;
    const orb = new Enemy("orb", boss.x + 8, boss.y + 10);
    orb.active = true;
    orb.vx = this.player.x < boss.x ? -90 : 90;
    orb.vy = -20;
    orb.timer = 3;
    this.level.enemies.push(orb);
  }

  private fight(): void {
    if (!this.level || this.player.mode !== "play") return;
    this.hash.clear();
    for (const enemy of this.level.enemies) {
      if (!enemy.dead && enemy.active && enemy.state !== "dead") this.hash.insert(enemy);
    }
    this.hash.query(this.player.x - 2, this.player.y - 2, this.player.w + 4, this.player.h + 4, this.near);
    for (const enemy of this.near) {
      if (enemy.dead || enemy.state === "dead") continue;
      if (!overlap(this.player, enemy)) continue;
      if (enemy.kind === "snapjaw" && enemy.y > enemy.homeY + 10) continue;
      if (this.player.star > 0 && enemy.kind !== "orb") {
        this.damageEnemy(enemy, true);
        continue;
      }
      const fromAbove = this.player.prevY + this.player.h <= enemy.y + 10;
      const falling = this.player.vy > 20;
      if (enemy.kind === "snapjaw") {
        this.hurt();
        continue;
      }
      if (falling && fromAbove && enemy.kind !== "orb") {
        this.stomp(enemy);
        continue;
      }
      if (enemy.kind === "sheller" && enemy.state === "shell") {
        this.kick(enemy);
        continue;
      }
      if (enemy.grace > 0) continue;
      if (enemy.state === "slide" && enemy.grace > 0) continue;
      this.hurt();
    }

    for (const enemy of this.level.enemies) {
      if (enemy.state !== "slide" || enemy.dead) continue;
      for (const other of this.level.enemies) {
        if (other === enemy || other.dead || other.state === "dead") continue;
        if (!overlap(enemy, other)) continue;
        if (other.kind === "snapjaw") continue;
        this.shellCombo = Math.min(8, this.shellCombo + 1);
        this.score += 100 * 2 ** (this.shellCombo - 1);
        this.damageEnemy(other, false);
        this.assets.audio.kick();
      }
    }
    if (!this.level.enemies.some((enemy) => enemy.state === "slide")) this.shellCombo = 0;
  }

  private stomp(enemy: Enemy): void {
    this.player.vy = -STOMP_BOUNCE;
    this.player.grounded = false;
    if (!this.reduced) this.camera.bump();
    this.assets.audio.stomp();
    if (enemy.kind === "boss") {
      this.damageEnemy(enemy, true);
      return;
    }
    if (enemy.kind === "sheller") {
      if (enemy.state === "walk") {
        enemy.state = "shell";
        enemy.vx = 0;
        this.score += 100;
        return;
      }
      if (enemy.state === "slide") {
        enemy.state = "shell";
        enemy.vx = 0;
        return;
      }
      this.kick(enemy);
      return;
    }
    enemy.squash();
    this.score += 100;
  }

  private kick(enemy: Enemy): void {
    enemy.state = "slide";
    enemy.dir = this.player.x < enemy.x ? 1 : -1;
    enemy.grace = 0.16;
    enemy.vx = enemy.dir * 200;
    this.assets.audio.kick();
    this.score += 100;
  }

  private damageEnemy(enemy: Enemy, stompBounce: boolean): void {
    if (enemy.kind === "boss") {
      if (enemy.grace > 0) return;
      enemy.hp -= 1;
      enemy.grace = 0.45;
      this.score += 1000;
      if (stompBounce) this.player.vy = -STOMP_BOUNCE;
      if (enemy.hp <= 0) {
        enemy.flipKill();
        if (this.level) stampFlag(this.level, Math.floor(enemy.x / TILE) - 3);
        this.assets.audio.clear();
      }
      return;
    }
    if (enemy.kind === "orb" || enemy.kind === "flyer" || enemy.kind === "snapjaw") enemy.flipKill();
    else enemy.squash();
    this.score += 100;
  }

  private stepItems(dt: number, world: TileWorld): void {
    for (const item of this.items) {
      const wasEmerging = item.emerging > 0;
      item.step(dt);
      if (item.dead) continue;
      if (wasEmerging && item.emerging <= 0) {
        if (item.kind === "byte" || item.kind === "life") item.vx = 46;
        if (item.kind === "star") item.vx = 62;
      }
      if (item.emerging > 0 || item.kind === "spark" || item.kind === "coinpop" || item.kind === "debris" || item.kind === "score") {
        if (item.emerging <= 0) {
          item.x += item.vx * dt;
          item.y += item.vy * dt;
        }
      } else {
        const dir = Math.sign(item.vx) || 1;
        const res = moveBody(item, world, dt, true);
        if (item.kind === "fireball") {
          if (res.hitWall || item.bounces > 4) item.dead = true;
          else if (res.grounded) {
            item.vy = -160;
            item.bounces += 1;
          }
        } else if (res.hitWall) item.vx = -dir * Math.max(40, Math.abs(item.vx) || 46);
        if (item.kind === "star" && res.grounded) item.vy = -200;
      }
      if (item.y > VIEW_H + 40 && item.kind !== "debris") item.dead = true;
      if (item.emerging > 0 || this.player.mode !== "play") continue;
      if (!overlap(item, this.player)) continue;
      this.takeItem(item);
    }
    for (const ball of this.items) {
      if (ball.kind !== "fireball" || ball.dead || !this.level) continue;
      for (const enemy of this.level.enemies) {
        if (enemy.dead || enemy.state === "dead" || !enemy.active) continue;
        if (!overlap(ball, enemy)) continue;
        ball.dead = true;
        this.damageEnemy(enemy, false);
        this.assets.audio.kick();
        break;
      }
    }
  }

  private takeItem(item: Item): void {
    if (item.kind === "byte") {
      if (this.player.form === "small") {
        this.player.setForm("super");
        this.player.mode = "grow";
        this.player.growT = 0.42;
      } else this.score += 1000;
      this.assets.audio.power();
      item.dead = true;
    } else if (item.kind === "spark") {
      const grew = this.player.form === "small";
      this.player.setForm("fire");
      if (grew) {
        this.player.mode = "grow";
        this.player.growT = 0.42;
      } else this.score += 1000;
      this.assets.audio.power();
      item.dead = true;
    } else if (item.kind === "star") {
      this.player.star = Math.max(this.player.star, 10);
      this.assets.audio.power();
      this.assets.audio.playMusic("star");
      item.dead = true;
    } else if (item.kind === "life") {
      this.lives += 1;
      this.score += 1000;
      this.assets.audio.oneUp();
      item.dead = true;
    }
  }

  private collectCoins(): void {
    if (!this.access || this.player.mode !== "play") return;
    const x0 = Math.floor(this.player.x / TILE);
    const x1 = Math.floor((this.player.x + this.player.w) / TILE);
    const y0 = Math.floor(this.player.y / TILE);
    const y1 = Math.floor((this.player.y + this.player.h) / TILE);
    for (let ty = y0; ty <= y1; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        if (this.access.tile(tx, ty) === T.COIN) {
          this.access.setTile(tx, ty, T.EMPTY);
          this.awardCoin(tx, ty);
        }
      }
    }
  }

  private tryWarp(): boolean {
    if (!this.level || !this.input.frame.down || !this.player.grounded || this.player.mode !== "play") return false;
    const feet = this.player.y + this.player.h;
    for (const warp of this.level.warps) {
      const top = warp.ty * TILE;
      const left = warp.tx * TILE;
      if (Math.abs(feet - top) < 8 && this.player.x < left + 32 && this.player.x + this.player.w > left) {
        this.load(warp.to, { keep: true });
        return true;
      }
    }
    return false;
  }

  private tryFlag(): void {
    if (!this.access || this.player.mode !== "play" || !this.level) return;
    const x0 = Math.floor(this.player.x / TILE);
    const x1 = Math.floor((this.player.x + this.player.w) / TILE);
    const y0 = Math.floor(this.player.y / TILE);
    const y1 = Math.floor((this.player.y + this.player.h) / TILE);
    for (let ty = y0; ty <= y1; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        if (this.access.tile(tx, ty) === T.FLAG) {
          this.player.mode = "pole";
          this.player.poleX = tx * TILE + 2;
          this.player.x = this.player.poleX;
          this.player.vx = 0;
          this.phase = "clear";
          this.assets.audio.stopMusic();
          return;
        }
      }
    }
  }

  private starTheme = false;

  private syncStarMusic(): void {
    if (!this.level) return;
    const on = this.player.star > 0;
    if (on && !this.starTheme) {
      this.starTheme = true;
      this.assets.audio.playMusic("star");
    } else if (!on && this.starTheme) {
      this.starTheme = false;
      this.assets.audio.playMusic(this.level.music);
    }
  }

  private rememberBest(): void {
    const prev = Number(localStorage.getItem(BEST_KEY) ?? "0") || 0;
    if (this.score > prev) localStorage.setItem(BEST_KEY, String(Math.floor(this.score)));
  }

  private draw(alpha: number): void {
    this.assets.audio.update();
    if (!this.app || !this.level || !this.worldLayer || !this.playerSprite || !this.debug) {
      this.paintHud();
      return;
    }
    if (this.phase === "menu" || this.phase === "gameover" || this.phase === "ending") return;
    const level = this.level;
    const focus = this.player.renderX(alpha) + this.player.w / 2;
    this.camera.update(focus, level.width * TILE);
    const camX = this.camera.originX();
    const camY = this.camera.originY();
    this.app.renderer.background.color = THEME_SKY[level.theme];
    this.drawDecor(level, camX, camY);
    this.drawTiles(level, camX, camY);
    this.drawEntities(alpha, camX, camY);
    this.drawPlayer(alpha, camX, camY);
    this.drawDebug(camX, camY);
    this.app.stage.addChild(this.playerSprite);
    this.app.stage.addChild(this.debug);
    this.app.renderer.render(this.app.stage);
    this.paintHud();
  }

  private paintHud(): void {
    if (!this.hud || this.phase === "menu") return;
    const endless = !!this.level?.endless;
    this.hud.update({
      score: this.score,
      coins: this.coins,
      world: this.level ? (this.level.id === "NULL" ? "-1" : this.level.id === "ENDLESS" ? "∞" : this.level.id) : "1-1",
      time: this.timeLeft,
      lives: this.lives,
      fps: this.loop.fps,
      frameMs: this.loop.frameMs,
      history: this.loop.frameHistory,
      endless,
      distance: endless ? Math.floor(this.player.x / TILE) : 0,
    });
  }

  private drawDecor(level: LevelData, camX: number, camY: number): void {
    while (this.decorSprites.length < level.decor.length) {
      const sprite = new Sprite();
      sprite.roundPixels = true;
      this.worldLayer?.addChild(sprite);
      this.decorSprites.push(sprite);
    }
    for (let i = 0; i < this.decorSprites.length; i++) {
      const sprite = this.decorSprites[i];
      const decor = level.decor[i];
      if (!sprite) continue;
      if (!decor) {
        sprite.visible = false;
        continue;
      }
      sprite.visible = true;
      sprite.texture = this.assets.get(decor.kind);
      const parallax = decor.kind === "cloud" ? 0.45 : decor.kind === "hill" ? 0.8 : 1;
      sprite.x = Math.round(decor.x - camX * parallax);
      sprite.y = Math.round(decor.y - camY);
    }
  }

  private drawTiles(level: LevelData, camX: number, camY: number): void {
    const x0 = Math.max(0, Math.floor(camX / TILE) - 1);
    const x1 = Math.min(level.width - 1, Math.ceil((camX + this.camera.viewW) / TILE) + 1);
    const seen = new Set<string>();
    const coinFrame = Math.floor(this.clock * 10) % 4;
    for (let ty = 0; ty < level.height; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        const id = level.tiles[ty * level.width + tx] ?? 0;
        if (id === T.EMPTY || isHidden(id)) continue;
        const key = `${tx},${ty}`;
        seen.add(key);
        let sprite = this.tileSprites.get(key);
        if (!sprite) {
          sprite = new Sprite();
          sprite.roundPixels = true;
          this.worldLayer?.addChild(sprite);
          this.tileSprites.set(key, sprite);
        }
        sprite.visible = true;
        sprite.texture = this.tileTexture(level, tx, ty, id, coinFrame);
        sprite.x = tx * TILE - camX;
        sprite.y = ty * TILE - camY - (this.bumps.get(key) ?? 0);
      }
    }
    for (const [key, sprite] of this.tileSprites) {
      if (!seen.has(key)) {
        sprite.destroy();
        this.tileSprites.delete(key);
      }
    }
  }

  private tileTexture(level: LevelData, tx: number, ty: number, id: number, coinFrame: number): Sprite["texture"] {
    const theme = level.theme;
    if (id === T.COIN) return this.assets.get(`coin-${coinFrame}`);
    if (id === T.GROUND) return this.assets.get(`${theme}-ground`);
    if (id === T.BRICK || id === T.BRICK_COIN) return this.assets.get(`${theme}-brick`);
    if (isQuery(id)) return this.assets.get(`${theme}-question`);
    if (id === T.USED) return this.assets.get(`${theme}-used`);
    if (id === T.PIPE) {
      const left = tx > 0 ? (level.tiles[ty * level.width + tx - 1] ?? 0) : 0;
      return this.assets.get(left === T.PIPE ? `${theme}-pipe-r` : `${theme}-pipe-l`);
    }
    if (id === T.PLATFORM) return this.assets.get(`${theme}-platform`);
    if (id === T.SPIKE) return this.assets.get(`${theme}-spike`);
    if (id === T.FLAG) {
      const above = ty > 0 ? (level.tiles[(ty - 1) * level.width + tx] ?? 0) : 0;
      return this.assets.get(above === T.FLAG ? `${theme}-flag` : `${theme}-flagtop`);
    }
    if (id === T.CASTLE) return this.assets.get(`${theme}-castle`);
    if (id === T.HARD) return this.assets.get(`${theme}-hard`);
    return this.assets.get(`${theme}-ground`);
  }

  private drawEntities(alpha: number, camX: number, camY: number): void {
    const aliveE = new Set<number>();
    for (const enemy of this.level?.enemies ?? []) {
      if (enemy.dead) continue;
      if (!enemy.active && enemy.x > this.camera.x + this.camera.viewW + 32) continue;
      aliveE.add(enemy.id);
      const sprite = this.ensure(this.enemySprites, enemy.id);
      sprite.texture = this.enemyTexture(enemy);
      sprite.anchor.set(0.5, 1);
      sprite.scale.x = enemy.dir >= 0 ? 1 : -1;
      if (enemy.kind === "flyer" || enemy.kind === "orb") sprite.scale.x = 1;
      sprite.x = Math.round(enemy.renderX(alpha) + enemy.w / 2 - camX);
      sprite.y = Math.round(enemy.renderY(alpha) + enemy.h - camY);
      sprite.visible = true;
      sprite.alpha = enemy.kind === "boss" && enemy.grace > 0 && Math.floor(this.clock * 20) % 2 === 0 ? 0.45 : 1;
    }
    for (const [id, sprite] of this.enemySprites) {
      if (!aliveE.has(id)) {
        sprite.destroy();
        this.enemySprites.delete(id);
      }
    }
    const aliveI = new Set<number>();
    for (const item of this.items) {
      if (item.dead) continue;
      aliveI.add(item.id);
      const sprite = this.ensure(this.itemSprites, item.id);
      sprite.texture = this.itemTexture(item);
      sprite.anchor.set(0.5, 1);
      sprite.scale.x = 1;
      sprite.x = Math.round(item.renderX(alpha) + item.w / 2 - camX);
      sprite.y = Math.round(item.renderY(alpha) + item.h - camY);
      sprite.visible = true;
    }
    for (const [id, sprite] of this.itemSprites) {
      if (!aliveI.has(id)) {
        sprite.destroy();
        this.itemSprites.delete(id);
      }
    }
  }

  private ensure(map: Map<number, Sprite>, id: number): Sprite {
    let sprite = map.get(id);
    if (!sprite) {
      sprite = new Sprite();
      sprite.roundPixels = true;
      this.app?.stage.addChild(sprite);
      map.set(id, sprite);
    }
    return sprite;
  }

  private enemyTexture(enemy: Enemy): Sprite["texture"] {
    const frame = Math.floor(enemy.anim * 8) % 2;
    if (enemy.kind === "gloob") return this.assets.get(enemy.state === "dead" ? "gloob-flat" : frame ? "gloob-1" : "gloob-0");
    if (enemy.kind === "sheller") {
      if (enemy.state === "shell" || enemy.state === "slide") return this.assets.get("shell-hide");
      return this.assets.get(frame ? "shell-1" : "shell-0");
    }
    if (enemy.kind === "snapjaw") return this.assets.get(frame ? "snap-1" : "snap-0");
    if (enemy.kind === "flyer") return this.assets.get(frame ? "fly-1" : "fly-0");
    if (enemy.kind === "boss") return this.assets.get(frame ? "boss-1" : "boss-0");
    return this.assets.get("orb");
  }

  private itemTexture(item: Item): Sprite["texture"] {
    if (item.kind === "coinpop") return this.assets.get(`coin-${Math.floor(this.clock * 12) % 4}`);
    if (item.kind === "fireball") return this.assets.get("fireball");
    if (item.kind === "debris") return this.assets.get("debris");
    if (item.kind === "spark") return this.assets.get("spark");
    if (item.kind === "star") return this.assets.get("star");
    if (item.kind === "life") return this.assets.get("life");
    return this.assets.get("byte");
  }

  private drawPlayer(alpha: number, camX: number, camY: number): void {
    const sprite = this.playerSprite;
    if (!sprite) return;
    const form = this.player.form === "small" ? "small" : this.player.form === "fire" ? "fire" : "super";
    let key = `ty-${form}-0`;
    if (this.player.mode === "dead") key = "ty-dead";
    else if (!this.player.grounded && this.player.mode === "play") key = `ty-${form}-jump`;
    else if (this.player.skid) key = `ty-${form}-skid`;
    else if (Math.abs(this.player.vx) > 16) key = `ty-${form}-${Math.floor(this.player.anim * 10) % 3}`;
    sprite.texture = this.assets.get(key);
    sprite.scale.x = this.player.facing >= 0 ? 1 : -1;
    sprite.x = Math.round(this.player.renderX(alpha) + this.player.w / 2 - camX);
    sprite.y = Math.round(this.player.renderY(alpha) + this.player.h - camY);
    const blink = this.player.invuln > 0 && Math.floor(this.clock * 16) % 2 === 0;
    sprite.visible = !blink;
    if (this.player.star > 0) {
      const tints = [0xffffff, 0xffe27a, 0x9fd6ff, 0xff9ec8];
      sprite.tint = tints[Math.floor(this.clock * 14) % tints.length] ?? 0xffffff;
    } else sprite.tint = 0xffffff;
  }

  private drawDebug(camX: number, camY: number): void {
    const g = this.debug;
    if (!g || !this.level) return;
    g.clear();
    if (!this.cheats.hitboxes && !this.cheats.cullGrid) return;
    if (this.cheats.cullGrid) {
      const start = Math.floor(camX / 64) * 64;
      for (let x = start; x < camX + this.camera.viewW; x += 64) {
        g.moveTo(x - camX, 0);
        g.lineTo(x - camX, this.camera.viewH);
      }
      g.stroke({ width: 1, color: 0x39ffb0, alpha: 0.35 });
    }
    if (!this.cheats.hitboxes) return;
    const box = (x: number, y: number, w: number, h: number, color: number) => {
      g.rect(Math.round(x - camX), Math.round(y - camY), w, h).stroke({ width: 1, color, alpha: 0.9 });
    };
    box(this.player.x, this.player.y, this.player.w, this.player.h, 0x5cff7a);
    for (const enemy of this.level.enemies) {
      if (!enemy.active) continue;
      box(enemy.x, enemy.y, enemy.w, enemy.h, 0xff5577);
    }
    const x0 = Math.max(0, Math.floor(camX / TILE) - 1);
    const x1 = Math.min(this.level.width - 1, Math.ceil((camX + this.camera.viewW) / TILE) + 1);
    for (let ty = 0; ty < this.level.height; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        const id = this.level.tiles[ty * this.level.width + tx] ?? 0;
        if (isSolid(id) || id === T.PLATFORM) box(tx * TILE, ty * TILE, TILE, TILE, 0x7eb6ff);
      }
    }
  }

  private clearSprites(): void {
    for (const sprite of this.tileSprites.values()) sprite.destroy();
    this.tileSprites.clear();
    for (const sprite of this.enemySprites.values()) sprite.destroy();
    this.enemySprites.clear();
    for (const sprite of this.itemSprites.values()) sprite.destroy();
    this.itemSprites.clear();
    for (const sprite of this.decorSprites) sprite.destroy();
    this.decorSprites = [];
  }
}

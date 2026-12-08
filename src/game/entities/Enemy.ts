import { Entity } from "@/game/entities/Entity";
import { ENEMY_WALK, GRAVITY_FALL, SHELL_SPEED, TILE } from "@/game/physics/Constants";
import type { EnemyKind } from "@/game/types";
import type { TileWorld } from "@/game/physics/Collision";
import { isSolid } from "@/game/physics/Constants";

export class Enemy extends Entity {
  kind: EnemyKind;
  dir = -1;
  state: "walk" | "shell" | "slide" | "dead" = "walk";
  active = false;
  hp = 1;
  timer = 0;
  homeY = 0;
  pipeX = 0;
  grace = 0;
  anim = 0;

  constructor(kind: EnemyKind, x: number, y: number) {
    super();
    this.kind = kind;
    this.x = x;
    this.y = y;
    this.prevX = x;
    this.prevY = y;
    this.homeY = y;
    if (kind === "boss") {
      this.w = 30;
      this.h = 30;
      this.hp = 5;
      this.dir = -1;
    } else if (kind === "orb") {
      this.w = 8;
      this.h = 8;
      this.state = "slide";
    } else if (kind === "snapjaw") {
      this.w = 14;
      this.h = 16;
    } else {
      this.w = 14;
      this.h = 14;
    }
  }

  step(dt: number, world: TileWorld, playerX: number): void {
    this.anim += dt;
    if (this.grace > 0) this.grace -= dt;
    if (this.state === "dead") {
      this.timer -= dt;
      this.vy += GRAVITY_FALL * dt;
      this.y += this.vy * dt;
      if (this.timer <= 0) this.dead = true;
      return;
    }
    if (this.kind === "snapjaw") {
      const close = Math.abs(playerX - (this.pipeX + 8)) < 28;
      const cycle = (Math.sin(this.anim * 1.7) + 1) / 2;
      const shown = this.homeY - 2;
      const hidden = this.homeY + 18;
      this.y = close ? hidden : hidden + (shown - hidden) * cycle;
      this.vx = 0;
      this.vy = 0;
      return;
    }
    if (this.kind === "orb") {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.timer -= dt;
      if (this.timer <= 0) this.dead = true;
      return;
    }
    if (this.kind === "flyer") {
      this.vx = this.dir * 42;
      this.vy = Math.sin(this.anim * 3) * 28;
      return;
    }
    if (this.state === "shell") {
      this.vx *= Math.max(0, 1 - dt * 8);
      if (Math.abs(this.vx) < 4) this.vx = 0;
      this.vy += GRAVITY_FALL * dt;
      return;
    }
    if (this.state === "slide") {
      this.vx = this.dir * SHELL_SPEED;
      this.vy += GRAVITY_FALL * dt;
      return;
    }
    if (this.kind === "boss") {
      this.timer -= dt;
      this.vx = this.dir * 28;
      this.vy += GRAVITY_FALL * dt;
      if (this.grounded && this.timer <= 0) {
        this.vy = -250;
        this.timer = 2.1;
      }
      return;
    }
    if (this.kind === "sheller" && this.grounded) {
      const ahead = this.dir > 0 ? this.x + this.w + 2 : this.x - 2;
      const foot = this.y + this.h + 2;
      const tx = Math.floor(ahead / TILE);
      const ty = Math.floor(foot / TILE);
      if (!isSolid(world.tile(tx, ty)) && !isSolid(world.tile(tx, ty - 1))) {
        this.dir *= -1;
      }
    }
    this.vx = this.dir * (this.kind === "sheller" ? ENEMY_WALK * 0.85 : ENEMY_WALK);
    this.vy += GRAVITY_FALL * dt;
  }

  squash(): void {
    this.state = "dead";
    this.timer = 0.45;
    this.vx = 0;
    this.vy = 0;
    this.h = 8;
  }

  flipKill(): void {
    this.state = "dead";
    this.timer = 1.2;
    this.vy = -180;
    this.vx = this.dir * -40;
  }
}

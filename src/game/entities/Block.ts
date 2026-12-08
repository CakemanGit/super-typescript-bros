import { Entity } from "@/game/entities/Entity";
import { GRAVITY_FALL, T } from "@/game/physics/Constants";
import type { BlockItem } from "@/game/types";

export type ItemKind = "byte" | "spark" | "star" | "life" | "fireball" | "debris" | "coinpop" | "score";

export class Item extends Entity {
  kind: ItemKind;
  life: number;
  emerging = 0;
  bounces = 0;
  text = "";

  constructor(kind: ItemKind, x: number, y: number) {
    super();
    this.kind = kind;
    this.x = x;
    this.y = y;
    this.prevX = x;
    this.prevY = y;
    this.life = kind === "debris" || kind === "coinpop" || kind === "score" ? 0.55 : kind === "fireball" ? 2.4 : 12;
    if (kind === "fireball" || kind === "debris") {
      this.w = 8;
      this.h = 8;
    } else if (kind === "score") {
      this.w = 8;
      this.h = 8;
      this.life = 0.7;
    } else {
      this.w = 14;
      this.h = 14;
    }
  }

  step(dt: number): void {
    this.life -= dt;
    if (this.life <= 0) {
      this.dead = true;
      return;
    }
    if (this.kind === "score") {
      this.y += this.vy * dt;
      this.vy *= 0.98;
      return;
    }
    if (this.emerging > 0) {
      this.emerging -= dt;
      this.y -= (16 / 0.36) * dt;
      this.vx = 0;
      this.vy = 0;
      return;
    }
    if (this.kind === "spark") return;
    this.vy += GRAVITY_FALL * dt;
  }
}

export function itemForBlock(id: number): ItemKind | "coin" | null {
  switch (id) {
    case T.Q_COIN:
    case T.H_COIN:
    case T.BRICK_COIN:
      return "coin";
    case T.Q_BYTE:
    case T.H_BYTE:
      return "byte";
    case T.Q_STAR:
    case T.H_STAR:
      return "star";
    case T.Q_LIFE:
    case T.H_LIFE:
      return "life";
    default:
      return null;
  }
}

export function blockFromItem(item: BlockItem): number {
  switch (item) {
    case "coin":
      return T.Q_COIN;
    case "byte":
      return T.Q_BYTE;
    case "star":
      return T.Q_STAR;
    case "life":
      return T.Q_LIFE;
    case "brick":
      return T.BRICK;
    case "bcoin":
      return T.BRICK_COIN;
    case "hcoin":
      return T.H_COIN;
    case "hbyte":
      return T.H_BYTE;
    case "hstar":
      return T.H_STAR;
    case "hlife":
      return T.H_LIFE;
    default:
      return T.Q_COIN;
  }
}

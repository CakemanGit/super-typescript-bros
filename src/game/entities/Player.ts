import type { FrameInput } from "@/game/core/Input";
import { Entity } from "@/game/entities/Entity";
import {
  COYOTE,
  FRICTION,
  GRAVITY_FALL,
  GRAVITY_RISE,
  JUMP,
  JUMP_BUFFER,
  JUMP_RUN,
  RUN_ACCEL,
  RUN_MAX,
  SKID_FRICTION,
  TERMINAL,
  WALK_ACCEL,
  WALK_MAX,
} from "@/game/physics/Constants";
import type { Cheats, FormId } from "@/game/types";

export type PlayerMode = "play" | "dead" | "pole" | "walk" | "bonus" | "grow" | "card";

export class Player extends Entity {
  form: FormId = "small";
  mode: PlayerMode = "card";
  coyote = 0;
  jumpBuffer = 0;
  cutJump = false;
  skid = false;
  star = 0;
  invuln = 0;
  growT = 0;
  fireCd = 0;
  anim = 0;
  noclip = false;
  poleX = 0;

  constructor() {
    super();
    this.resize();
  }

  resize(): void {
    const feet = this.y + this.h;
    this.w = 12;
    this.h = this.form === "small" ? 15 : 30;
    this.y = feet - this.h;
  }

  setForm(form: FormId): void {
    const prev = this.form;
    this.form = form;
    if ((prev === "small") !== (form === "small")) this.resize();
  }

  step(input: FrameInput, dt: number, cheats: Cheats, grip: number, gravScale: number): { shoot: boolean; jumped: boolean } {
    this.anim += dt;
    if (this.fireCd > 0) this.fireCd -= dt;
    if (this.invuln > 0) this.invuln -= dt;
    if (!cheats.infiniteStar && this.star > 0) this.star -= dt;
    if (cheats.infiniteStar) this.star = 99;
    this.noclip = cheats.noclip;
    this.skid = false;
    const idle = { shoot: false, jumped: false };

    if (this.mode === "dead") {
      this.vy += GRAVITY_FALL * dt;
      this.y += this.vy * dt;
      return idle;
    }
    if (this.mode === "grow") {
      this.vx = 0;
      this.vy = 0;
      this.growT -= dt;
      if (this.growT <= 0) this.mode = "play";
      return idle;
    }
    if (this.mode === "card" || this.mode === "bonus") {
      this.vx = 0;
      this.vy = 0;
      return idle;
    }
    if (this.mode === "pole") {
      this.vx = 0;
      this.x = this.poleX;
      this.vy = 90;
      return idle;
    }
    if (this.mode === "walk") {
      this.vx = 62;
      this.facing = 1;
      this.vy += GRAVITY_FALL * cheats.gravity * gravScale * dt;
      return idle;
    }

    if (this.noclip) {
      const sp = 170 * cheats.runMult;
      this.vx = 0;
      this.vy = 0;
      if (input.left) this.vx = -sp;
      if (input.right) this.vx = sp;
      if (input.jumpHeld || input.up) this.vy = -sp;
      if (input.down) this.vy = sp;
      if (this.vx !== 0) this.facing = Math.sign(this.vx);
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.grounded = false;
      return idle;
    }

    const run = input.runHeld;
    const max = (run ? RUN_MAX : WALK_MAX) * cheats.runMult;
    let accel = (run ? RUN_ACCEL : WALK_ACCEL) * Math.max(0.45, grip);
    if (!this.grounded) accel *= 0.62;
    const fric = FRICTION * grip;

    if (input.left && !input.right) {
      this.skid = this.grounded && this.vx > 36;
      const rate = this.vx > 20 ? SKID_FRICTION * Math.max(grip, 0.35) : accel;
      this.vx -= rate * dt;
      this.facing = -1;
    } else if (input.right && !input.left) {
      this.skid = this.grounded && this.vx < -36;
      const rate = this.vx < -20 ? SKID_FRICTION * Math.max(grip, 0.35) : accel;
      this.vx += rate * dt;
      this.facing = 1;
    } else {
      const f = fric * dt;
      if (Math.abs(this.vx) <= f) this.vx = 0;
      else this.vx -= Math.sign(this.vx) * f;
    }
    if (this.vx > max) this.vx = max;
    if (this.vx < -max) this.vx = -max;

    if (input.jumpPressed) this.jumpBuffer = JUMP_BUFFER;
    else this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    if (this.grounded) this.coyote = COYOTE;
    else this.coyote = Math.max(0, this.coyote - dt);

    let jumped = false;
    if (this.jumpBuffer > 0 && (this.grounded || this.coyote > 0)) {
      const fast = Math.abs(this.vx) > WALK_MAX * 0.92;
      this.vy = -(fast ? JUMP_RUN : JUMP) * cheats.jumpMult;
      this.grounded = false;
      this.coyote = 0;
      this.jumpBuffer = 0;
      this.cutJump = false;
      jumped = true;
    } else if (!input.jumpHeld && this.vy < -40 && !this.cutJump) {
      this.vy *= 0.48;
      this.cutJump = true;
    }

    const rising = this.vy < 0;
    let g = (rising ? GRAVITY_RISE : GRAVITY_FALL) * cheats.gravity * gravScale;
    if (Math.abs(this.vy) < 28) g *= 0.55;
    this.vy += g * dt;
    if (this.vy > TERMINAL) this.vy = TERMINAL;

    const shoot = input.runPressed && this.form === "fire" && this.fireCd <= 0 && this.mode === "play";
    return { shoot, jumped };
  }
}

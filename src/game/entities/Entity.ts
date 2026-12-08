let nextId = 1;

export class Entity {
  id: number = nextId++;
  x = 0;
  y = 0;
  w = 16;
  h = 16;
  prevX = 0;
  prevY = 0;
  vx = 0;
  vy = 0;
  grounded = false;
  facing = 1;
  dead = false;

  capture(): void {
    this.prevX = this.x;
    this.prevY = this.y;
  }

  renderX(alpha: number): number {
    return this.prevX + (this.x - this.prevX) * alpha;
  }

  renderY(alpha: number): number {
    return this.prevY + (this.y - this.prevY) * alpha;
  }
}

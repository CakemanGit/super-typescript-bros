import type { Cheats, FormId, SpawnKind } from "@/game/types";
import { LEVEL_ORDER } from "@/game/world/levelScripts";

const SPAWNS: { id: SpawnKind; label: string }[] = [
  { id: "gloob", label: "Gloob" },
  { id: "sheller", label: "Sheller" },
  { id: "flyer", label: "Moth" },
  { id: "byte", label: "Byte" },
  { id: "spark", label: "Spark" },
  { id: "star", label: "Star" },
  { id: "life", label: "1-UP" },
];

export class CheatMenu {
  readonly el: HTMLElement;
  onChange: () => void = () => {};
  onForm: (form: FormId) => void = () => {};
  onWarp: (id: string) => void = () => {};

  constructor(
    parent: HTMLElement,
    private cheats: Cheats,
  ) {
    this.el = document.createElement("aside");
    this.el.className = "stb-cheat";
    this.el.hidden = true;
    const options = [...LEVEL_ORDER, "ENDLESS"]
      .map((id) => `<option value="${id}">${id === "NULL" ? "Null World" : id}</option>`)
      .join("");
    this.el.innerHTML = `
      <header><b>Cheat console</b><span>~ to close</span></header>
      <p class="stb-cheat-label">Player</p>
      <div class="stb-seg">
        <button type="button" data-form="small">Small</button>
        <button type="button" data-form="super">Super</button>
        <button type="button" data-form="fire">Blaze</button>
      </div>
      <label class="stb-check"><input type="checkbox" data-c="infiniteStar" /> Infinite star</label>
      <label class="stb-check"><input type="checkbox" data-c="infiniteLives" /> Infinite lives</label>
      <label class="stb-check"><input type="checkbox" data-c="noclip" /> Noclip / fly</label>
      <p class="stb-cheat-label">Physics</p>
      <label class="stb-field">Time scale <output data-out="timeScale"></output><input type="range" min="25" max="300" data-s="timeScale" /></label>
      <label class="stb-field">Jump <output data-out="jumpMult"></output><input type="range" min="50" max="250" data-s="jumpMult" /></label>
      <label class="stb-field">Gravity <output data-out="gravity"></output><input type="range" min="30" max="250" data-s="gravity" /></label>
      <label class="stb-field">Run speed <output data-out="runMult"></output><input type="range" min="50" max="300" data-s="runMult" /></label>
      <p class="stb-cheat-label">World</p>
      <label class="stb-field">Warp <select data-warp>${options}</select></label>
      <p class="stb-cheat-label">Click to spawn</p>
      <div class="stb-seg stb-wrap" data-spawns>
        <button type="button" data-spawn="">Off</button>
        ${SPAWNS.map((item) => `<button type="button" data-spawn="${item.id}">${item.label}</button>`).join("")}
      </div>
      <p class="stb-cheat-label">Debug</p>
      <label class="stb-check"><input type="checkbox" data-c="hitboxes" /> Hitboxes</label>
      <label class="stb-check"><input type="checkbox" data-c="cullGrid" /> Culling grid</label>`;
    parent.appendChild(this.el);
    this.el.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const form = target.dataset.form;
      if (form === "small" || form === "super" || form === "fire") this.onForm(form);
      if (target.dataset.spawn !== undefined) {
        const id = target.dataset.spawn;
        this.cheats.spawn = id === "" ? null : (id as SpawnKind);
        this.onChange();
        this.paint();
      }
    });
    this.el.addEventListener("change", (event) => {
      const target = event.target;
      if (target instanceof HTMLSelectElement && target.dataset.warp !== undefined) {
        this.onWarp(target.value);
      }
    });
    this.el.addEventListener("input", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      const key = target.dataset.c;
      if (key === "infiniteStar" || key === "infiniteLives" || key === "noclip" || key === "hitboxes" || key === "cullGrid") {
        this.cheats[key] = target.checked;
      }
      const slider = target.dataset.s;
      if (slider === "timeScale" || slider === "jumpMult" || slider === "gravity" || slider === "runMult") {
        this.cheats[slider] = Number(target.value) / 100;
      }
      this.onChange();
      this.paint();
    });
    this.paint();
  }

  paint(): void {
    for (const input of this.el.querySelectorAll<HTMLInputElement>("[data-c]")) {
      const key = input.dataset.c;
      if (key === "infiniteStar" || key === "infiniteLives" || key === "noclip" || key === "hitboxes" || key === "cullGrid") {
        input.checked = this.cheats[key];
      }
    }
    for (const input of this.el.querySelectorAll<HTMLInputElement>("[data-s]")) {
      const key = input.dataset.s;
      if (key === "timeScale" || key === "jumpMult" || key === "gravity" || key === "runMult") {
        input.value = String(Math.round(this.cheats[key] * 100));
        const out = this.el.querySelector(`[data-out="${key}"]`);
        if (out) out.textContent = `${this.cheats[key].toFixed(2)}×`;
      }
    }
    for (const button of this.el.querySelectorAll<HTMLButtonElement>("[data-spawn]")) {
      const id = button.dataset.spawn ?? "";
      const current = this.cheats.spawn ?? "";
      button.classList.toggle("is-on", id === current);
    }
  }

  toggle(): void {
    this.el.hidden = !this.el.hidden;
    if (!this.el.hidden) this.paint();
  }

  hide(): void {
    this.el.hidden = true;
  }
}

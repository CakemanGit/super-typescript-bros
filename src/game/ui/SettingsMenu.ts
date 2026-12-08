import type { Input } from "@/game/core/Input";
import type { AspectMode, BindAction, FpsCap, Settings } from "@/game/types";

const FPS: { id: FpsCap; label: string }[] = [
  { id: 60, label: "60" },
  { id: 120, label: "120" },
  { id: 144, label: "144" },
  { id: 165, label: "165" },
  { id: 0, label: "Uncapped" },
];

const ASPECTS: AspectMode[] = ["4:3", "16:9", "21:9"];

const ACTIONS: { id: BindAction; label: string }[] = [
  { id: "left", label: "Left" },
  { id: "right", label: "Right" },
  { id: "down", label: "Down / pipe" },
  { id: "jump", label: "Jump" },
  { id: "run", label: "Run / shoot" },
  { id: "pause", label: "Pause" },
  { id: "cheat", label: "Cheat console" },
];

export class SettingsMenu {
  readonly el: HTMLElement;
  onClose: () => void = () => {};
  onChange: () => void = () => {};
  private listening: HTMLButtonElement | null = null;

  constructor(
    parent: HTMLElement,
    private settings: Settings,
    private input: Input,
  ) {
    this.el = document.createElement("section");
    this.el.className = "stb-screen";
    this.el.hidden = true;
    this.el.innerHTML = `
      <div class="stb-menu-card stb-sheet">
        <header class="stb-sheet-head">
          <h2>Settings</h2>
          <button type="button" data-close class="stb-text">Close</button>
        </header>
        <div class="stb-field">
          <span>Target FPS</span>
          <div class="stb-seg" data-fps></div>
        </div>
        <label class="stb-field">Master <input type="range" min="0" max="100" data-v="master" /></label>
        <label class="stb-field">Music <input type="range" min="0" max="100" data-v="music" /></label>
        <label class="stb-field">SFX <input type="range" min="0" max="100" data-v="sfx" /></label>
        <label class="stb-check"><input type="checkbox" data-mute /> Mute</label>
        <div class="stb-field"><span>Aspect</span><div class="stb-seg" data-aspect></div></div>
        <label class="stb-check"><input type="checkbox" data-crt /> CRT scanlines</label>
        <label class="stb-check"><input type="checkbox" data-int /> Integer scaling</label>
        <div class="stb-binds" data-binds></div>
      </div>`;
    parent.appendChild(this.el);
    const fps = this.el.querySelector("[data-fps]");
    const aspect = this.el.querySelector("[data-aspect]");
    const binds = this.el.querySelector("[data-binds]");
    if (fps) {
      fps.innerHTML = FPS.map((item) => `<button type="button" data-fps-id="${item.id}">${item.label}</button>`).join("");
    }
    if (aspect) {
      aspect.innerHTML = ASPECTS.map((item) => `<button type="button" data-aspect-id="${item}">${item}</button>`).join("");
    }
    if (binds) {
      binds.innerHTML = ACTIONS.map(
        (action) =>
          `<div class="stb-bind"><span>${action.label}</span><button type="button" data-bind="${action.id}"></button></div>`,
      ).join("");
    }
    this.el.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.dataset.close !== undefined) {
        this.listening = null;
        this.input.capture = null;
        this.onClose();
        return;
      }
      const fpsId = target.dataset.fpsId;
      if (fpsId !== undefined) {
        const cap = Number(fpsId);
        if (cap === 0 || cap === 60 || cap === 120 || cap === 144 || cap === 165) {
          this.settings.fpsCap = cap;
          this.onChange();
          this.paint();
        }
      }
      const aspectId = target.dataset.aspectId;
      if (aspectId === "4:3" || aspectId === "16:9" || aspectId === "21:9") {
        this.settings.aspect = aspectId;
        this.onChange();
        this.paint();
      }
      const bind = target.dataset.bind;
      if (bind && target instanceof HTMLButtonElement) {
        this.listening = target;
        this.input.capture = bind as BindAction;
        target.textContent = "Press a key";
      }
    });
    this.el.addEventListener("input", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.dataset.v === "master") this.settings.master = Number(target.value) / 100;
      if (target.dataset.v === "music") this.settings.music = Number(target.value) / 100;
      if (target.dataset.v === "sfx") this.settings.sfx = Number(target.value) / 100;
      if (target.dataset.mute !== undefined) this.settings.muted = target.checked;
      if (target.dataset.crt !== undefined) this.settings.crt = target.checked;
      if (target.dataset.int !== undefined) this.settings.integerScale = target.checked;
      this.onChange();
    });
    this.input.onRebind = (action, code) => {
      this.settings.binds[action] = [code, ...this.settings.binds[action].filter((item) => item !== code)].slice(0, 4);
      this.input.binds = this.settings.binds;
      this.listening = null;
      this.onChange();
      this.paint();
    };
    this.paint();
  }

  paint(): void {
    for (const button of this.el.querySelectorAll<HTMLButtonElement>("[data-fps-id]")) {
      button.classList.toggle("is-on", Number(button.dataset.fpsId) === this.settings.fpsCap);
    }
    for (const button of this.el.querySelectorAll<HTMLButtonElement>("[data-aspect-id]")) {
      button.classList.toggle("is-on", button.dataset.aspectId === this.settings.aspect);
    }
    const master = this.el.querySelector<HTMLInputElement>("[data-v=master]");
    const music = this.el.querySelector<HTMLInputElement>("[data-v=music]");
    const sfx = this.el.querySelector<HTMLInputElement>("[data-v=sfx]");
    const mute = this.el.querySelector<HTMLInputElement>("[data-mute]");
    const crt = this.el.querySelector<HTMLInputElement>("[data-crt]");
    const integer = this.el.querySelector<HTMLInputElement>("[data-int]");
    if (master) master.value = String(Math.round(this.settings.master * 100));
    if (music) music.value = String(Math.round(this.settings.music * 100));
    if (sfx) sfx.value = String(Math.round(this.settings.sfx * 100));
    if (mute) mute.checked = this.settings.muted;
    if (crt) crt.checked = this.settings.crt;
    if (integer) integer.checked = this.settings.integerScale;
    for (const button of this.el.querySelectorAll<HTMLButtonElement>("[data-bind]")) {
      const id = button.dataset.bind as BindAction | undefined;
      if (!id || button === this.listening) continue;
      button.textContent = this.settings.binds[id].join(" · ");
    }
  }

  show(): void {
    this.paint();
    this.el.hidden = false;
  }

  hide(): void {
    this.el.hidden = true;
    this.listening = null;
    this.input.capture = null;
  }
}

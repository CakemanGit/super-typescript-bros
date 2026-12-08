import { i as __toESM } from "../_runtime.mjs";
import { G as require_jsx_runtime, K as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B-ehgUDP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var g = (n, h) => ({
	op: "ground",
	n,
	h
});
var gap = (n) => ({
	op: "gap",
	n
});
var lava = (n) => ({
	op: "lava",
	n
});
var pipe = (h, snap, warp) => ({
	op: "pipe",
	h,
	snap,
	warp
});
var stairs = (n) => ({
	op: "stairs",
	n
});
var stairdown = (n) => ({
	op: "stairdown",
	n
});
var pyramid = (n) => ({
	op: "pyramid",
	n
});
var bridge = (n, y) => ({
	op: "bridge",
	n,
	y
});
var block = (dx, y, item) => ({
	op: "block",
	dx,
	y,
	item
});
var coins = (dx, y, n) => ({
	op: "coins",
	dx,
	y,
	n
});
var foe = (dx, kind) => ({
	op: "enemy",
	dx,
	kind
});
var flag = { op: "flag" };
var boss = { op: "boss" };
function stage(theme, music, time, ops, extra) {
	return {
		theme,
		music,
		time,
		grip: extra?.grip ?? 1,
		grav: extra?.grav ?? 1,
		ceiling: extra?.ceiling,
		endless: extra?.endless,
		ops
	};
}
var LEVELS = [
	{
		id: "1-1",
		name: "Meadow Gate",
		json: stage("meadow", "overworld", 400, [
			g(30),
			block(-16, 9, "coin"),
			block(-12, 9, "byte"),
			block(-14, 6, "coin"),
			coins(-13, 8, 3),
			foe(-6, "gloob"),
			foe(-22, "gloob"),
			g(8),
			pipe(2),
			g(12),
			foe(-4, "gloob"),
			pipe(3, true),
			g(8),
			gap(2),
			g(14),
			block(-8, 9, "coin"),
			foe(-5, "sheller"),
			foe(-11, "gloob"),
			stairs(4),
			g(6),
			gap(3),
			g(12),
			pyramid(4),
			g(10),
			block(-6, 9, "star"),
			foe(-8, "gloob"),
			coins(-12, 7, 4),
			g(8),
			flag
		])
	},
	{
		id: "1-2",
		name: "Copper Tunnel",
		json: stage("underground", "underground", 300, [
			g(22),
			block(-10, 9, "coin"),
			block(-8, 9, "bcoin"),
			block(-6, 9, "coin"),
			block(-12, 6, "hbyte"),
			foe(-4, "gloob"),
			coins(-14, 8, 5),
			g(10),
			pipe(2, true),
			g(8),
			gap(2),
			g(16),
			foe(-3, "sheller"),
			foe(-9, "gloob"),
			block(-7, 9, "life"),
			pipe(4, false, "2-1"),
			g(4),
			pipe(4, false, "3-1"),
			g(4),
			pipe(4, false, "4-1"),
			g(12),
			stairs(3),
			gap(2),
			g(10),
			flag
		], { ceiling: true })
	},
	{
		id: "1-3",
		name: "Trellis Run",
		json: stage("meadow", "overworld", 300, [
			g(12),
			bridge(4, 12),
			bridge(3, 10),
			bridge(4, 12),
			g(8),
			foe(-3, "flyer"),
			gap(3),
			g(6),
			bridge(5, 11),
			bridge(3, 9),
			coins(-6, 8, 4),
			g(10),
			pipe(2),
			foe(-6, "sheller"),
			gap(3),
			stairs(4),
			gap(2),
			g(8),
			block(-4, 9, "byte"),
			bridge(4, 12),
			g(10),
			pyramid(3),
			foe(-8, "gloob"),
			g(8),
			flag
		])
	},
	{
		id: "1-4",
		name: "Keep of Types",
		json: stage("castle", "castle", 300, [
			g(16),
			foe(-5, "gloob"),
			lava(3),
			g(10),
			pipe(3, true),
			g(8),
			lava(4),
			bridge(5, 12),
			g(10),
			foe(-4, "sheller"),
			block(-6, 9, "byte"),
			stairs(3),
			lava(3),
			g(12),
			block(-5, 9, "star"),
			boss
		])
	},
	{
		id: "2-1",
		name: "Dune Circuit",
		json: stage("desert", "overworld", 400, [
			g(24),
			pyramid(3),
			block(-14, 9, "coin"),
			block(-10, 9, "coin"),
			foe(-6, "gloob"),
			foe(-18, "sheller"),
			g(8),
			gap(3),
			g(10),
			pyramid(5),
			pipe(2),
			g(8),
			gap(2),
			g(12),
			foe(-4, "gloob"),
			foe(-8, "gloob"),
			block(-6, 6, "byte"),
			coins(-9, 8, 4),
			stairs(5),
			gap(3),
			g(14),
			pipe(3, true),
			g(10),
			flag
		])
	},
	{
		id: "2-2",
		name: "Tomb Compile",
		json: stage("underground", "underground", 300, [
			g(18),
			coins(-8, 8, 6),
			block(-12, 9, "bcoin"),
			block(-6, 6, "hstar"),
			foe(-4, "sheller"),
			g(8),
			gap(2),
			g(14),
			pipe(3, true),
			foe(-10, "gloob"),
			stairs(4),
			gap(2),
			g(12),
			block(-5, 9, "life"),
			pipe(3, false, "5-1"),
			g(10),
			flag
		], { ceiling: true })
	},
	{
		id: "2-3",
		name: "Riser Canyon",
		json: stage("desert", "overworld", 300, [
			g(10),
			gap(3),
			stairs(4),
			gap(2),
			stairdown(4),
			g(8),
			bridge(4, 11),
			gap(2),
			g(8),
			foe(-3, "flyer"),
			pyramid(4),
			gap(3),
			g(10),
			pipe(4, true),
			foe(-12, "sheller"),
			block(-6, 9, "star"),
			g(8),
			gap(4),
			g(12),
			flag
		])
	},
	{
		id: "2-4",
		name: "Sand Citadel",
		json: stage("castle", "castle", 300, [
			g(12),
			lava(4),
			g(8),
			foe(-3, "sheller"),
			pipe(2, true),
			lava(3),
			bridge(6, 12),
			g(8),
			stairs(4),
			lava(3),
			g(10),
			block(-4, 9, "byte"),
			foe(-7, "gloob"),
			lava(4),
			g(14),
			boss
		])
	},
	{
		id: "3-1",
		name: "Tidewalk",
		json: stage("water", "overworld", 400, [
			g(20),
			bridge(5, 12),
			g(8),
			foe(-14, "gloob"),
			block(-10, 9, "coin"),
			block(-8, 9, "byte"),
			pipe(2),
			g(6),
			gap(2),
			bridge(4, 11),
			g(12),
			foe(-5, "sheller"),
			coins(-8, 7, 5),
			pipe(3, true),
			g(8),
			gap(3),
			g(10),
			stairs(3),
			g(12),
			flag
		])
	},
	{
		id: "3-2",
		name: "Kelp Crypt",
		json: stage("underground", "underground", 300, [
			g(16),
			coins(-6, 8, 8),
			block(-10, 9, "coin"),
			block(-8, 6, "hlife"),
			foe(-3, "gloob"),
			g(6),
			gap(2),
			g(18),
			pipe(4, true),
			foe(-6, "sheller"),
			stairs(3),
			gap(2),
			g(8),
			pipe(3, false, "6-1"),
			g(10),
			flag
		], { ceiling: true })
	},
	{
		id: "3-3",
		name: "Archipelago",
		json: stage("water", "overworld", 300, [
			g(8),
			bridge(3, 12),
			gap(2),
			bridge(4, 11),
			bridge(3, 9),
			coins(-5, 7, 3),
			g(6),
			foe(-2, "flyer"),
			gap(3),
			g(8),
			pipe(2, true),
			bridge(5, 12),
			g(8),
			block(-4, 9, "star"),
			gap(3),
			stairs(4),
			g(10),
			flag
		])
	},
	{
		id: "3-4",
		name: "Brine Keep",
		json: stage("castle", "castle", 300, [
			g(14),
			lava(5),
			bridge(4, 12),
			g(8),
			pipe(3, true),
			foe(-10, "sheller"),
			lava(3),
			g(12),
			stairs(3),
			block(-8, 9, "byte"),
			lava(4),
			g(10),
			foe(-4, "gloob"),
			boss
		])
	},
	{
		id: "4-1",
		name: "Night Orchard",
		json: stage("night", "night", 400, [
			g(26),
			foe(-8, "gloob"),
			foe(-16, "flyer"),
			block(-12, 9, "coin"),
			block(-9, 9, "byte"),
			block(-10, 6, "coin"),
			g(8),
			gap(2),
			g(10),
			pipe(3),
			foe(-4, "sheller"),
			gap(3),
			g(14),
			pyramid(3),
			coins(-12, 8, 4),
			stairs(4),
			g(8),
			gap(2),
			g(12),
			block(-5, 9, "star"),
			flag
		])
	},
	{
		id: "4-2",
		name: "Root Cellar",
		json: stage("underground", "underground", 300, [
			g(20),
			block(-8, 9, "bcoin"),
			block(-5, 9, "bcoin"),
			coins(-12, 7, 6),
			foe(-3, "gloob"),
			foe(-14, "sheller"),
			gap(2),
			g(16),
			pipe(2, true),
			stairs(5),
			gap(2),
			g(10),
			block(-4, 6, "hlife"),
			pipe(4, false, "7-1"),
			g(8),
			flag
		], { ceiling: true })
	},
	{
		id: "4-3",
		name: "Canopy Gaps",
		json: stage("night", "night", 300, [
			g(8),
			bridge(4, 12),
			bridge(3, 10),
			foe(-6, "flyer"),
			gap(2),
			g(6),
			bridge(5, 11),
			coins(-4, 8, 4),
			gap(3),
			stairs(3),
			gap(2),
			g(8),
			pipe(3, true),
			foe(-10, "sheller"),
			bridge(4, 12),
			g(8),
			block(-3, 9, "byte"),
			gap(3),
			g(12),
			flag
		])
	},
	{
		id: "4-4",
		name: "Owl Gate",
		json: stage("castle", "castle", 300, [
			g(10),
			lava(3),
			g(8),
			pipe(4, true),
			lava(4),
			bridge(5, 11),
			g(8),
			foe(-3, "flyer"),
			stairs(4),
			lava(3),
			g(12),
			block(-6, 9, "star"),
			foe(-8, "sheller"),
			boss
		])
	},
	{
		id: "5-1",
		name: "Powder Start",
		json: stage("snow", "overworld", 400, [
			g(28),
			foe(-6, "gloob"),
			foe(-14, "sheller"),
			block(-16, 9, "coin"),
			block(-12, 9, "byte"),
			g(6),
			gap(2),
			g(16),
			pipe(2),
			gap(3),
			g(12),
			stairs(3),
			foe(-10, "gloob"),
			coins(-8, 7, 4),
			gap(2),
			g(14),
			pyramid(3),
			g(10),
			flag
		], { grip: .2 })
	},
	{
		id: "5-2",
		name: "Ice Vault",
		json: stage("underground", "underground", 300, [
			g(18),
			coins(-7, 8, 7),
			block(-11, 9, "coin"),
			block(-6, 6, "hbyte"),
			foe(-4, "sheller"),
			gap(2),
			g(20),
			pipe(3, true),
			stairs(3),
			gap(2),
			g(10),
			block(-4, 9, "life"),
			flag
		], {
			ceiling: true,
			grip: .28
		})
	},
	{
		id: "5-3",
		name: "Glide Ridge",
		json: stage("snow", "overworld", 300, [
			g(10),
			gap(3),
			g(8),
			bridge(5, 12),
			gap(2),
			g(6),
			foe(-3, "flyer"),
			stairs(4),
			gap(3),
			g(10),
			pipe(2, true),
			block(-8, 9, "star"),
			gap(2),
			pyramid(4),
			g(12),
			flag
		], { grip: .18 })
	},
	{
		id: "5-4",
		name: "Frost Throne",
		json: stage("castle", "castle", 300, [
			g(12),
			lava(3),
			g(10),
			foe(-4, "sheller"),
			lava(4),
			bridge(5, 12),
			g(8),
			pipe(3, true),
			stairs(3),
			block(-5, 9, "byte"),
			lava(3),
			g(14),
			boss
		], { grip: .3 })
	},
	{
		id: "6-1",
		name: "Cinder Path",
		json: stage("volcano", "castle", 400, [
			g(18),
			foe(-6, "gloob"),
			lava(3),
			g(10),
			block(-8, 9, "coin"),
			block(-5, 9, "byte"),
			pipe(2, true),
			g(8),
			lava(4),
			g(12),
			foe(-4, "sheller"),
			stairs(4),
			lava(2),
			g(10),
			coins(-6, 8, 4),
			pyramid(3),
			g(8),
			flag
		])
	},
	{
		id: "6-2",
		name: "Magma Duct",
		json: stage("underground", "underground", 300, [
			g(14),
			lava(3),
			g(12),
			coins(-6, 7, 5),
			block(-8, 9, "bcoin"),
			foe(-3, "sheller"),
			pipe(3, true),
			g(8),
			lava(2),
			g(14),
			stairs(3),
			block(-4, 6, "hstar"),
			g(10),
			flag
		], { ceiling: true })
	},
	{
		id: "6-3",
		name: "Ash Bridges",
		json: stage("volcano", "castle", 300, [
			g(8),
			lava(3),
			bridge(4, 11),
			g(6),
			foe(-2, "flyer"),
			lava(2),
			bridge(5, 10),
			coins(-4, 8, 3),
			g(8),
			pipe(3, true),
			gap(3),
			g(8),
			stairs(4),
			lava(3),
			g(10),
			block(-4, 9, "life"),
			flag
		])
	},
	{
		id: "6-4",
		name: "Core Keep",
		json: stage("castle", "castle", 280, [
			g(10),
			lava(4),
			g(6),
			pipe(2, true),
			lava(3),
			bridge(4, 12),
			g(8),
			foe(-3, "sheller"),
			lava(4),
			stairs(3),
			g(8),
			block(-4, 9, "star"),
			lava(3),
			g(12),
			boss
		])
	},
	{
		id: "7-1",
		name: "Cumulus",
		json: stage("sky", "overworld", 400, [
			g(14),
			bridge(4, 12),
			bridge(3, 10),
			bridge(4, 12),
			g(6),
			foe(-10, "flyer"),
			coins(-8, 8, 4),
			bridge(5, 11),
			g(8),
			block(-4, 9, "byte"),
			gap(2),
			bridge(4, 10),
			g(10),
			pipe(2),
			foe(-6, "flyer"),
			g(8),
			stairs(3),
			g(8),
			flag
		], { grav: .86 })
	},
	{
		id: "7-2",
		name: "Stratocache",
		json: stage("underground", "underground", 300, [
			g(16),
			coins(-6, 6, 6),
			block(-10, 9, "coin"),
			block(-7, 9, "star"),
			foe(-3, "gloob"),
			gap(2),
			g(12),
			pipe(3, true),
			bridge(4, 11),
			g(10),
			stairs(3),
			block(-5, 6, "hlife"),
			g(8),
			flag
		], {
			ceiling: true,
			grav: .9
		})
	},
	{
		id: "7-3",
		name: "Jet Stream",
		json: stage("sky", "overworld", 280, [
			g(8),
			bridge(3, 12),
			bridge(3, 10),
			bridge(3, 8),
			bridge(3, 10),
			bridge(4, 12),
			g(6),
			foe(-4, "flyer"),
			foe(-8, "flyer"),
			gap(2),
			bridge(5, 11),
			coins(-4, 7, 5),
			g(8),
			block(-3, 9, "life"),
			gap(3),
			g(10),
			flag
		], { grav: .82 })
	},
	{
		id: "7-4",
		name: "Nimbus Throne",
		json: stage("castle", "castle", 300, [
			g(10),
			bridge(4, 12),
			lava(3),
			g(8),
			pipe(3, true),
			foe(-6, "flyer"),
			lava(3),
			stairs(3),
			g(8),
			block(-4, 9, "byte"),
			bridge(4, 11),
			g(10),
			boss
		], { grav: .9 })
	},
	{
		id: "8-1",
		name: "Outer Wall",
		json: stage("castle", "castle", 300, [
			g(18),
			foe(-5, "sheller"),
			foe(-12, "gloob"),
			lava(3),
			g(10),
			pipe(3, true),
			stairs(4),
			lava(2),
			g(12),
			block(-8, 9, "coin"),
			block(-5, 9, "byte"),
			foe(-3, "sheller"),
			gap(2),
			g(10),
			pyramid(3),
			g(8),
			flag
		])
	},
	{
		id: "8-2",
		name: "Inner Ward",
		json: stage("underground", "underground", 280, [
			g(14),
			coins(-5, 7, 6),
			block(-9, 9, "bcoin"),
			foe(-3, "sheller"),
			lava(2),
			g(12),
			pipe(4, true),
			stairs(4),
			gap(2),
			g(10),
			block(-4, 6, "hstar"),
			foe(-8, "gloob"),
			g(8),
			flag
		], { ceiling: true })
	},
	{
		id: "8-3",
		name: "Last Bridge",
		json: stage("castle", "castle", 260, [
			g(8),
			lava(3),
			bridge(4, 12),
			lava(2),
			bridge(3, 10),
			g(6),
			foe(-2, "flyer"),
			pipe(3, true),
			lava(3),
			stairs(4),
			gap(2),
			g(8),
			bridge(5, 11),
			g(8),
			block(-4, 9, "star"),
			foe(-6, "sheller"),
			lava(2),
			g(10),
			flag
		])
	},
	{
		id: "8-4",
		name: "Runtime King",
		json: stage("castle", "castle", 400, [
			g(16),
			foe(-6, "sheller"),
			lava(4),
			g(8),
			pipe(3, true),
			lava(3),
			bridge(5, 12),
			g(8),
			stairs(4),
			foe(-10, "gloob"),
			block(-6, 9, "byte"),
			lava(4),
			g(10),
			pipe(2, true),
			foe(-4, "flyer"),
			lava(3),
			bridge(4, 11),
			g(12),
			block(-5, 9, "star"),
			coins(-8, 7, 4),
			boss
		])
	},
	{
		id: "NULL",
		name: "Null World",
		json: stage("null", "null", 300, [
			g(12),
			gap(2),
			g(6),
			block(-4, 8, "hstar"),
			coins(-8, 6, 4),
			lava(3),
			bridge(4, 11),
			g(8),
			foe(-3, "flyer"),
			foe(-6, "gloob"),
			pipe(3, false, "1-1"),
			gap(2),
			pyramid(3),
			block(-10, 9, "life"),
			g(8),
			stairs(3),
			gap(2),
			g(10),
			flag
		], {
			ceiling: true,
			grav: .72
		})
	}
];
var LEVEL_ORDER = LEVELS.map((level) => level.id);
function levelMeta(id) {
	return LEVELS.find((level) => level.id === id);
}
function nextLevelId(id) {
	if (id === "NULL" || id === "ENDLESS") return null;
	const i = LEVEL_ORDER.indexOf(id);
	if (i < 0) return null;
	const next = LEVEL_ORDER[i + 1];
	if (!next || next === "NULL") return null;
	return next;
}
/** Menu card markup. Shared with the route so the first HTML paint matches the live menu. */
function menuShellHtml() {
	return `
      <div class="stb-menu-card">
        <p class="stb-eyebrow">A 165 FPS fixed-timestep platformer</p>
        <h1><span>SUPER</span><span>TYPESCRIPT</span><span>BROS.</span></h1>
        <p class="stb-by">by CakemanHD</p>
        <p class="stb-lead">Run, jump, and compile your way across eight worlds. Arrows or A/D move, Z or Space jumps, X or Shift runs and shoots.</p>
        <div class="stb-menu-actions">
          <button type="button" data-start="1-1" class="stb-primary">Start</button>
          <button type="button" data-endless>Endless</button>
          <button type="button" data-null>Null World</button>
          <button type="button" data-settings>Settings</button>
        </div>
        <p class="stb-best">Best score <b data-best>000000</b></p>
        <div class="stb-levels">${[
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8
	].map((world) => {
		return `<div class="stb-world"><span>World ${world}</span><div class="stb-world-row">${[
			1,
			2,
			3,
			4
		].map((level) => {
			const id = `${world}-${level}`;
			return `<button type="button" data-level="${id}"><b>${id}</b><small>${LEVELS.find((entry) => entry.id === id)?.name ?? ""}</small></button>`;
		}).join("")}</div></div>`;
	}).join("")}</div>
        <p class="stb-hint">Esc pauses · ~ opens the cheat console · Down enters marked pipes</p>
      </div>`;
}
var MainMenu = class {
	el;
	onPlay = () => {};
	onSettings = () => {};
	best;
	constructor(parent) {
		this.el = document.createElement("section");
		this.el.className = "stb-screen stb-menu";
		this.el.innerHTML = menuShellHtml();
		parent.appendChild(this.el);
		const best = this.el.querySelector("[data-best]");
		if (!(best instanceof HTMLElement)) throw new Error("missing best");
		this.best = best;
		this.el.addEventListener("click", (event) => {
			const target = event.target;
			if (!(target instanceof HTMLElement)) return;
			const button = target.closest("button");
			if (!(button instanceof HTMLButtonElement)) return;
			if (button.dataset.settings !== void 0) {
				this.onSettings();
				return;
			}
			if (button.dataset.endless !== void 0) {
				this.onPlay("ENDLESS");
				return;
			}
			if (button.dataset.null !== void 0) {
				this.onPlay("NULL");
				return;
			}
			const id = button.dataset.start ?? button.dataset.level;
			if (id) this.onPlay(id);
		});
	}
	setBest(score) {
		this.best.textContent = String(score).padStart(6, "0");
	}
	show() {
		this.el.hidden = false;
	}
	hide() {
		this.el.hidden = true;
	}
};
var FlowScreens = class {
	card;
	pause;
	over;
	ending;
	onResume = () => {};
	onSettings = () => {};
	onMenu = () => {};
	onRetry = () => {};
	constructor(parent) {
		this.card = document.createElement("div");
		this.card.className = "stb-card-banner";
		this.card.hidden = true;
		this.card.innerHTML = `<p data-k>WORLD</p><h2 data-id>1-1</h2><p data-name></p>`;
		parent.appendChild(this.card);
		this.pause = this.panel(`
      <h2>Paused</h2>
      <div class="stb-menu-actions">
        <button type="button" data-act="resume" class="stb-primary">Resume</button>
        <button type="button" data-act="settings">Settings</button>
        <button type="button" data-act="menu">Quit to menu</button>
      </div>`);
		this.over = this.panel(`
      <p class="stb-eyebrow">Runtime halted</p>
      <h2>Game Over</h2>
      <p data-score></p>
      <div class="stb-menu-actions">
        <button type="button" data-act="retry" class="stb-primary">Try again</button>
        <button type="button" data-act="menu">Menu</button>
      </div>`);
		this.ending = this.panel(`
      <p class="stb-eyebrow">Exit code 0</p>
      <h2>Build Succeeded</h2>
      <p>The runtime is stable. Eight worlds compiled clean.</p>
      <p data-score></p>
      <p class="stb-by">SUPER TYPESCRIPT BROS. · by CakemanHD</p>
      <div class="stb-menu-actions">
        <button type="button" data-act="menu" class="stb-primary">Menu</button>
      </div>`);
		parent.append(this.pause, this.over, this.ending);
		for (const root of [
			this.pause,
			this.over,
			this.ending
		]) root.addEventListener("click", (event) => {
			const target = event.target;
			if (!(target instanceof HTMLElement)) return;
			const button = target.closest("button");
			if (!(button instanceof HTMLButtonElement)) return;
			const act = button.dataset.act;
			if (act === "resume") this.onResume();
			if (act === "settings") this.onSettings();
			if (act === "menu") this.onMenu();
			if (act === "retry") this.onRetry();
		});
	}
	panel(html) {
		const el = document.createElement("section");
		el.className = "stb-screen";
		el.hidden = true;
		el.innerHTML = `<div class="stb-menu-card stb-narrow">${html}</div>`;
		return el;
	}
	showCard(id, name) {
		const kid = this.card.querySelector("[data-id]");
		const kname = this.card.querySelector("[data-name]");
		if (kid) kid.textContent = id === "NULL" ? "-1" : id === "ENDLESS" ? "∞" : id;
		if (kname) kname.textContent = name;
		this.card.hidden = false;
	}
	hideCard() {
		this.card.hidden = true;
	}
	showOver(score) {
		const node = this.over.querySelector("[data-score]");
		if (node) node.textContent = `Score ${String(score).padStart(6, "0")}`;
		this.over.hidden = false;
	}
	showEnding(score) {
		const node = this.ending.querySelector("[data-score]");
		if (node) node.textContent = `Final score ${String(score).padStart(6, "0")}`;
		this.ending.hidden = false;
	}
};
var routes_exports = /* @__PURE__ */ __exportAll({ component: () => Home });
var gameReady = typeof window === "undefined" ? Promise.resolve(null) : import("./main-BV4iGMsv.mjs").then((n) => n.t);
function Home() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!ref.current) return;
		let stop;
		let cancelled = false;
		gameReady.then((mod) => {
			if (cancelled || !mod || !ref.current) return;
			stop = mod.startGame(ref.current);
		});
		return () => {
			cancelled = true;
			stop?.();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "stb-root",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "stb-stage",
			hidden: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "stb-screen stb-menu",
			dangerouslySetInnerHTML: { __html: menuShellHtml() }
		})]
	});
}
//#endregion
export { levelMeta as a, LEVEL_ORDER as i, FlowScreens as n, nextLevelId as o, MainMenu as r, routes_exports as t };

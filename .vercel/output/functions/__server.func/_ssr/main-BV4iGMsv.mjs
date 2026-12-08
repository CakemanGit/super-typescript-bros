import { n as __exportAll } from "../_runtime.mjs";
import { a as levelMeta, i as LEVEL_ORDER, n as FlowScreens, o as nextLevelId, r as MainMenu } from "./routes-B-ehgUDP.mjs";
import { a as Texture, i as Container, n as Application, o as TextureStyle, r as Sprite, t as Graphics } from "../_libs/pixi.js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/main-BV4iGMsv.js
var main_BV4iGMsv_exports = /* @__PURE__ */ __exportAll({ startGame: () => startGame });
var THEME_SKY = {
	meadow: 6067452,
	underground: 0,
	castle: 1312780,
	desert: 15779178,
	night: 791616,
	snow: 12180980,
	volcano: 2755596,
	water: 1931456,
	sky: 7915263,
	null: 1312792
};
var PALS = {
	meadow: {
		top: "#5cce3c",
		topDark: "#2e8a22",
		dirt: "#c46a32",
		pebble: "#8a4420",
		brick: "#e06038",
		brickDark: "#8a3018",
		pipe: "#2aaa48",
		pipeHi: "#8af07a",
		pipeLo: "#146828",
		hard: "#d0d4dc",
		castle: "#c84b3a",
		spike: "#ff5a2a"
	},
	underground: {
		top: "#3d7adf",
		topDark: "#1a3e86",
		dirt: "#16386a",
		pebble: "#0c2044",
		brick: "#3458a8",
		brickDark: "#182858",
		pipe: "#3a7a32",
		pipeHi: "#8ad070",
		pipeLo: "#184018",
		hard: "#2a4a88",
		castle: "#4060b0",
		spike: "#4a78d0"
	},
	castle: {
		top: "#6a6870",
		topDark: "#3a3840",
		dirt: "#2a282e",
		pebble: "#141418",
		brick: "#6a4038",
		brickDark: "#3a201c",
		pipe: "#3a6a48",
		pipeHi: "#80c890",
		pipeLo: "#183020",
		hard: "#4a4850",
		castle: "#7a5048",
		spike: "#ff4a18"
	},
	desert: {
		top: "#f0d078",
		topDark: "#c89840",
		dirt: "#d08840",
		pebble: "#a06028",
		brick: "#e08048",
		brickDark: "#8a4020",
		pipe: "#c0a050",
		pipeHi: "#ffe0a0",
		pipeLo: "#806028",
		hard: "#e8d0a0",
		castle: "#c07040",
		spike: "#e05820"
	},
	night: {
		top: "#2f8a48",
		topDark: "#143820",
		dirt: "#142818",
		pebble: "#0a180c",
		brick: "#6a3060",
		brickDark: "#301028",
		pipe: "#246038",
		pipeHi: "#68c080",
		pipeLo: "#102818",
		hard: "#3a4068",
		castle: "#503060",
		spike: "#c04080"
	},
	snow: {
		top: "#ffffff",
		topDark: "#c5d8ea",
		dirt: "#8eb4d4",
		pebble: "#6a90b0",
		brick: "#d5e2ee",
		brickDark: "#8aa4bc",
		pipe: "#d0e4f4",
		pipeHi: "#ffffff",
		pipeLo: "#7aa0c0",
		hard: "#eef6ff",
		castle: "#b9c8d8",
		spike: "#7ec8e8"
	},
	volcano: {
		top: "#5a3a30",
		topDark: "#2a1612",
		dirt: "#1a1010",
		pebble: "#3a1810",
		brick: "#6a2820",
		brickDark: "#3a100c",
		pipe: "#4a3030",
		pipeHi: "#a06050",
		pipeLo: "#200c0c",
		hard: "#3a3030",
		castle: "#5a2820",
		spike: "#ff6a10"
	},
	water: {
		top: "#2aaa78",
		topDark: "#146848",
		dirt: "#145040",
		pebble: "#0c3028",
		brick: "#c06040",
		brickDark: "#6a2818",
		pipe: "#1a8870",
		pipeHi: "#7ae0c0",
		pipeLo: "#0c4038",
		hard: "#d0ece4",
		castle: "#2a7068",
		spike: "#1888c0"
	},
	sky: {
		top: "#ffffff",
		topDark: "#d5d8e4",
		dirt: "#b7bfd0",
		pebble: "#8e98b0",
		brick: "#e4e7f0",
		brickDark: "#a8b0c4",
		pipe: "#d8dce8",
		pipeHi: "#ffffff",
		pipeLo: "#98a0b4",
		hard: "#f4f6fb",
		castle: "#c8d0e0",
		spike: "#8eb4e0"
	},
	null: {
		top: "#ff40c8",
		topDark: "#801060",
		dirt: "#240818",
		pebble: "#00ffc8",
		brick: "#201838",
		brickDark: "#080010",
		pipe: "#401850",
		pipeHi: "#ffa0e0",
		pipeLo: "#180818",
		hard: "#302040",
		castle: "#ff40c8",
		spike: "#39ffb0"
	}
};
var THEMES = Object.keys(PALS);
function midi(n) {
	return 440 * Math.pow(2, (n - 69) / 12);
}
var SONGS = {
	title: {
		bpm: 120,
		mel: [
			72,
			76,
			79,
			84,
			79,
			76,
			74,
			72,
			71,
			72,
			76,
			79,
			76,
			74,
			72,
			67
		],
		bass: [
			48,
			48,
			55,
			55,
			53,
			53,
			48,
			48,
			47,
			47,
			43,
			43,
			41,
			45,
			48,
			48
		],
		harm: [
			0,
			67,
			0,
			72,
			0,
			67,
			0,
			64,
			0,
			67,
			0,
			72,
			0,
			69,
			0,
			64
		]
	},
	overworld: {
		bpm: 136,
		mel: [
			72,
			76,
			79,
			76,
			81,
			79,
			76,
			74,
			72,
			74,
			76,
			79,
			81,
			79,
			76,
			72,
			74,
			77,
			74,
			72,
			71,
			72,
			74,
			76,
			79,
			76,
			74,
			72,
			71,
			69,
			71,
			72
		],
		bass: [
			48,
			48,
			55,
			55,
			53,
			53,
			50,
			50,
			48,
			48,
			47,
			47,
			45,
			45,
			48,
			48,
			46,
			46,
			53,
			53,
			43,
			43,
			50,
			50,
			48,
			48,
			45,
			45,
			43,
			43,
			47,
			48
		],
		harm: [
			0,
			67,
			0,
			72,
			0,
			69,
			0,
			67,
			0,
			65,
			0,
			67,
			0,
			72,
			0,
			67,
			0,
			69,
			0,
			65,
			0,
			64,
			0,
			67,
			0,
			72,
			0,
			67,
			0,
			64,
			0,
			67
		]
	},
	underground: {
		bpm: 124,
		mel: [
			60,
			63,
			67,
			63,
			65,
			63,
			60,
			58,
			55,
			58,
			60,
			63,
			67,
			70,
			67,
			63,
			65,
			63,
			62,
			60,
			58,
			55,
			58,
			60
		],
		bass: [
			36,
			36,
			43,
			43,
			41,
			41,
			36,
			36,
			31,
			31,
			36,
			36,
			43,
			43,
			39,
			39,
			41,
			41,
			38,
			38,
			36,
			36,
			34,
			36
		],
		harm: [
			0,
			55,
			0,
			58,
			0,
			55,
			0,
			51,
			0,
			55,
			0,
			58,
			0,
			63,
			0,
			58,
			0,
			55,
			0,
			51,
			0,
			50,
			0,
			55
		]
	},
	castle: {
		bpm: 92,
		mel: [
			62,
			62,
			65,
			62,
			69,
			67,
			65,
			62,
			60,
			62,
			65,
			69,
			67,
			65,
			62,
			60
		],
		bass: [
			38,
			38,
			45,
			45,
			43,
			43,
			38,
			38,
			36,
			36,
			41,
			41,
			43,
			43,
			38,
			36
		],
		harm: [
			0,
			50,
			0,
			53,
			0,
			57,
			0,
			53,
			0,
			50,
			0,
			53,
			0,
			57,
			0,
			50
		]
	},
	night: {
		bpm: 118,
		mel: [
			67,
			70,
			74,
			70,
			72,
			70,
			67,
			65,
			63,
			67,
			70,
			74,
			77,
			74,
			70,
			67
		],
		bass: [
			46,
			46,
			53,
			53,
			51,
			51,
			46,
			46,
			44,
			44,
			51,
			51,
			53,
			53,
			49,
			46
		],
		harm: [
			0,
			63,
			0,
			67,
			0,
			63,
			0,
			60,
			0,
			58,
			0,
			63,
			0,
			67,
			0,
			63
		]
	},
	star: {
		bpm: 186,
		mel: [
			72,
			76,
			79,
			84,
			79,
			76,
			81,
			84,
			79,
			76,
			74,
			79,
			76,
			72,
			76,
			79
		],
		bass: [
			48,
			55,
			48,
			55,
			49,
			56,
			49,
			56,
			47,
			54,
			47,
			54,
			48,
			55,
			48,
			55
		],
		harm: [
			76,
			0,
			79,
			0,
			77,
			0,
			81,
			0,
			74,
			0,
			77,
			0,
			76,
			0,
			79,
			0
		]
	},
	null: {
		bpm: 150,
		mel: [
			61,
			66,
			61,
			70,
			63,
			68,
			62,
			73,
			61,
			66,
			58,
			70,
			64,
			67,
			61,
			74
		],
		bass: [
			37,
			37,
			42,
			42,
			39,
			39,
			44,
			44,
			37,
			36,
			42,
			41,
			40,
			39,
			37,
			36
		],
		harm: [
			0,
			73,
			0,
			70,
			0,
			75,
			0,
			68,
			0,
			73,
			0,
			66,
			0,
			70,
			0,
			61
		]
	}
};
var Chiptune = class {
	ctx = null;
	master = null;
	musicBus = null;
	sfxBus = null;
	noise = null;
	song = null;
	songId = null;
	step = 0;
	next = 0;
	masterV = .8;
	musicV = .55;
	sfxV = .8;
	muted = false;
	pending = null;
	unlock() {
		if (!this.ctx) {
			const Ctx = window.AudioContext || window.webkitAudioContext;
			if (!Ctx) return;
			this.ctx = new Ctx({ latencyHint: "interactive" });
			this.master = this.ctx.createGain();
			this.musicBus = this.ctx.createGain();
			this.sfxBus = this.ctx.createGain();
			this.musicBus.connect(this.master);
			this.sfxBus.connect(this.master);
			this.master.connect(this.ctx.destination);
			const samples = this.ctx.sampleRate * .4;
			this.noise = this.ctx.createBuffer(1, samples, this.ctx.sampleRate);
			const data = this.noise.getChannelData(0);
			for (let i = 0; i < samples; i++) data[i] = Math.random() * 2 - 1;
			this.applyGains();
		}
		if (this.ctx.state === "suspended") this.ctx.resume();
		if (this.pending) {
			const id = this.pending;
			this.pending = null;
			this.playMusic(id);
		}
	}
	setVolumes(master, music, sfx, muted) {
		this.masterV = master;
		this.musicV = music;
		this.sfxV = sfx;
		this.muted = muted;
		this.applyGains();
	}
	curve(v) {
		return Math.max(0, Math.min(1, v)) ** 2;
	}
	applyGains() {
		if (!this.ctx || !this.master || !this.musicBus || !this.sfxBus) return;
		const now = this.ctx.currentTime;
		const m = this.muted ? 0 : this.curve(this.masterV);
		this.master.gain.setTargetAtTime(m, now, .03);
		this.musicBus.gain.setTargetAtTime(this.curve(this.musicV), now, .03);
		this.sfxBus.gain.setTargetAtTime(this.curve(this.sfxV), now, .03);
	}
	playMusic(id) {
		if (!this.ctx) {
			this.pending = id;
			return;
		}
		if (this.songId === id && this.song) return;
		this.songId = id;
		this.song = SONGS[id];
		this.step = 0;
		this.next = this.ctx.currentTime + .05;
	}
	stopMusic() {
		this.song = null;
		this.songId = null;
		this.pending = null;
	}
	update() {
		if (!this.ctx || !this.song || !this.musicBus) return;
		const look = .25;
		const beat = 60 / this.song.bpm / 2;
		while (this.next < this.ctx.currentTime + look) {
			const i = this.step % this.song.mel.length;
			this.voice(this.song.mel[i] ?? 0, this.next, beat * .92, "square", .07);
			this.voice(this.song.bass[i % this.song.bass.length] ?? 0, this.next, beat * .95, "triangle", .09);
			this.voice(this.song.harm[i % this.song.harm.length] ?? 0, this.next, beat * .8, "square", .035);
			this.next += beat;
			this.step += 1;
		}
	}
	voice(note, time, dur, type, gain) {
		if (!this.ctx || !this.musicBus || note <= 0) return;
		const osc = this.ctx.createOscillator();
		const g = this.ctx.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(midi(note), time);
		g.gain.setValueAtTime(1e-4, time);
		g.gain.exponentialRampToValueAtTime(gain, time + .012);
		g.gain.exponentialRampToValueAtTime(1e-4, time + dur);
		osc.connect(g);
		g.connect(this.musicBus);
		osc.start(time);
		osc.stop(time + dur + .02);
	}
	blip(freq, dur, type, gain, slideTo) {
		if (!this.ctx || !this.sfxBus) return;
		const t = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		const g = this.ctx.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(freq, t);
		if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t + dur);
		g.gain.setValueAtTime(gain, t);
		g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
		osc.connect(g);
		g.connect(this.sfxBus);
		osc.start(t);
		osc.stop(t + dur + .02);
	}
	burst(dur, gain) {
		if (!this.ctx || !this.sfxBus || !this.noise) return;
		const t = this.ctx.currentTime;
		const src = this.ctx.createBufferSource();
		src.buffer = this.noise;
		const filter = this.ctx.createBiquadFilter();
		filter.type = "highpass";
		filter.frequency.value = 900;
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(gain, t);
		g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
		src.connect(filter);
		filter.connect(g);
		g.connect(this.sfxBus);
		src.start(t);
		src.stop(t + dur);
	}
	jump() {
		this.blip(320, .12, "square", .08, 640);
	}
	coin() {
		this.blip(988, .07, "square", .06);
		window.setTimeout(() => this.blip(1318, .12, "square", .06), 70);
	}
	stomp() {
		this.blip(180, .09, "square", .08, 70);
		this.burst(.06, .05);
	}
	bump() {
		this.blip(140, .06, "square", .05, 80);
	}
	breakBrick() {
		this.burst(.12, .1);
		this.blip(90, .1, "square", .05, 50);
	}
	power() {
		[
			523,
			659,
			784,
			1046
		].forEach((f, i) => {
			window.setTimeout(() => this.blip(f, .12, "square", .06), i * 70);
		});
	}
	fire() {
		this.blip(720, .09, "square", .05, 240);
	}
	die() {
		[
			520,
			440,
			349,
			262,
			196
		].forEach((f, i) => {
			window.setTimeout(() => this.blip(f, .18, "square", .07), i * 110);
		});
	}
	kick() {
		this.blip(220, .08, "square", .07, 90);
	}
	oneUp() {
		[
			784,
			988,
			1318
		].forEach((f, i) => window.setTimeout(() => this.blip(f, .12, "square", .06), i * 90));
	}
	clear() {
		[
			523,
			659,
			784,
			1046,
			784,
			1046
		].forEach((f, i) => {
			window.setTimeout(() => this.blip(f, .14, "square", .06), i * 120);
		});
	}
};
function px(ctx, x, y, w, h, color) {
	ctx.fillStyle = color;
	ctx.fillRect(x, y, w, h);
}
function bake(map, key, w, h, draw) {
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
function drawTy(ctx, form, frame, jump, skid) {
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
	px(ctx, 5, bodyY + Math.floor(bodyH * .45), 6, 2, gold);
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
function drawGround(ctx, pal) {
	px(ctx, 0, 0, 16, 16, pal.dirt);
	px(ctx, 0, 0, 16, 4, pal.top);
	px(ctx, 0, 4, 16, 1, pal.topDark);
	px(ctx, 2, 8, 2, 2, pal.pebble);
	px(ctx, 10, 11, 3, 1, pal.pebble);
	px(ctx, 6, 14, 2, 1, pal.pebble);
}
function drawBrick(ctx, pal) {
	px(ctx, 0, 0, 16, 16, pal.brick);
	px(ctx, 0, 0, 16, 1, pal.brickDark);
	px(ctx, 0, 7, 16, 1, pal.brickDark);
	px(ctx, 0, 8, 16, 1, "#00000022");
	px(ctx, 0, 15, 16, 1, pal.brickDark);
	px(ctx, 7, 1, 1, 6, pal.brickDark);
	px(ctx, 3, 9, 1, 6, pal.brickDark);
	px(ctx, 12, 9, 1, 6, pal.brickDark);
}
function drawQuestion(ctx) {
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
function drawUsed(ctx) {
	px(ctx, 0, 0, 16, 16, "#c8b48a");
	px(ctx, 0, 0, 16, 1, "#8a7858");
	px(ctx, 0, 15, 16, 1, "#8a7858");
	px(ctx, 0, 0, 1, 16, "#8a7858");
	px(ctx, 15, 0, 1, 16, "#8a7858");
	px(ctx, 4, 7, 8, 2, "#8a7858");
}
function drawPipe(ctx, pal, side) {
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
function drawPlatform(ctx, pal) {
	px(ctx, 0, 0, 16, 4, pal.top);
	px(ctx, 0, 4, 16, 2, pal.topDark);
	px(ctx, 2, 2, 2, 1, "#ffffff88");
}
function drawSpike(ctx, pal, hot) {
	px(ctx, 0, 6, 16, 10, hot ? "#7a1808" : pal.pipeLo);
	px(ctx, 0, 10, 16, 6, pal.spike);
	px(ctx, 1, 4, 4, 8, pal.spike);
	px(ctx, 6, 2, 4, 10, hot ? "#ffd060" : pal.spike);
	px(ctx, 11, 5, 4, 7, pal.spike);
}
function drawFlag(ctx, cloth) {
	px(ctx, 7, 0, 2, 16, "#f4f0e6");
	px(ctx, 6, 0, 1, 16, "#c8c2b4");
	if (cloth) {
		px(ctx, 9, 1, 6, 6, "#f5c542");
		px(ctx, 10, 2, 2, 2, "#3178c6");
		px(ctx, 13, 3, 1, 3, "#3178c6");
	}
}
function drawCastle(ctx, pal) {
	px(ctx, 0, 0, 16, 16, pal.castle);
	px(ctx, 0, 0, 4, 3, pal.brickDark);
	px(ctx, 6, 0, 4, 3, pal.brickDark);
	px(ctx, 12, 0, 4, 3, pal.brickDark);
	px(ctx, 2, 8, 3, 4, "#1a0c0c");
	px(ctx, 11, 8, 3, 4, "#1a0c0c");
}
function drawHard(ctx, pal) {
	px(ctx, 0, 0, 16, 16, pal.hard);
	px(ctx, 0, 0, 16, 1, pal.topDark);
	px(ctx, 0, 15, 16, 1, pal.topDark);
	px(ctx, 0, 0, 1, 16, pal.topDark);
	px(ctx, 15, 0, 1, 16, pal.topDark);
	px(ctx, 4, 4, 8, 8, pal.topDark);
	px(ctx, 6, 6, 4, 4, pal.hard);
}
function drawCoin(ctx, frame) {
	const w = [
		6,
		4,
		2,
		4
	][frame] ?? 4;
	const x = 8 - Math.floor(w / 2);
	px(ctx, x, 2, w, 12, "#f5c542");
	px(ctx, x, 2, w, 2, "#ffe7a0");
	px(ctx, x, 12, w, 2, "#a87810");
}
var AssetLoader = class {
	textures = /* @__PURE__ */ new Map();
	audio = new Chiptune();
	ready = false;
	init() {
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
		for (const form of [
			"small",
			"super",
			"fire"
		]) {
			const h = form === "small" ? 16 : 32;
			for (const frame of [
				0,
				1,
				2
			]) bake(this.textures, `ty-${form}-${frame}`, 16, h, (ctx) => drawTy(ctx, form, frame, false, false));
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
	get(name) {
		return this.textures.get(name) ?? Texture.EMPTY;
	}
};
var FIXED_DT_MS = 1e3 / 120;
/**
* Speeds are pixels/second, tuned to the published NES Super Mario Bros. per-frame
* figures (walk 1.5625 px, run 2.5625 px, jump ~5 px, gravity ~0.22–0.34 px
* at 60 Hz) so motion stays authentic while the renderer runs uncapped.
*/
var WALK_MAX = 93.75;
var RUN_MAX = 153.75;
var WALK_ACCEL = .09 * 60 * 60;
var RUN_ACCEL = .13 * 60 * 60;
var SKID_FRICTION = .24 * 60 * 60;
var GRAVITY_FALL = .34 * 60 * 60;
var STOMP_BOUNCE = 4.1 * 60;
var COYOTE = .08;
var JUMP_BUFFER = .11;
var T = {
	EMPTY: 0,
	GROUND: 1,
	BRICK: 2,
	Q_COIN: 3,
	Q_BYTE: 4,
	Q_STAR: 5,
	Q_LIFE: 6,
	USED: 7,
	PIPE: 8,
	COIN: 9,
	FLAG: 10,
	H_COIN: 11,
	H_BYTE: 12,
	H_STAR: 13,
	H_LIFE: 14,
	PLATFORM: 15,
	SPIKE: 16,
	BRICK_COIN: 17,
	HARD: 18,
	CASTLE: 19
};
var SOLID = /* @__PURE__ */ new Set([
	T.GROUND,
	T.BRICK,
	T.Q_COIN,
	T.Q_BYTE,
	T.Q_STAR,
	T.Q_LIFE,
	T.USED,
	T.PIPE,
	T.BRICK_COIN,
	T.HARD,
	T.CASTLE
]);
function isSolid(id) {
	return SOLID.has(id);
}
function isOneWay(id) {
	return id === T.PLATFORM;
}
function isHazard(id) {
	return id === T.SPIKE;
}
function isQuery(id) {
	return id === T.Q_COIN || id === T.Q_BYTE || id === T.Q_STAR || id === T.Q_LIFE;
}
function isHidden(id) {
	return id === T.H_COIN || id === T.H_BYTE || id === T.H_STAR || id === T.H_LIFE;
}
function viewWidth(aspect) {
	return Math.max(256, Math.round(240 * (aspect === "4:3" ? 4 / 3 : aspect === "21:9" ? 21 / 9 : 16 / 9) / 16) * 16);
}
/**
* Decoupled loop: physics accumulates at a fixed 120 Hz step, rendering runs
* on requestAnimationFrame and can be capped (60/120/144/165) or left uncapped.
* `alpha` is the leftover accumulator fraction used for render interpolation.
*/
var GameLoop = class {
	fpsCap = 165;
	timeScale = 1;
	paused = false;
	onBegin = null;
	onFixed = null;
	onRender = null;
	raf = 0;
	last = 0;
	lastPresent = 0;
	acc = 0;
	running = false;
	fps = 0;
	frameMs = 0;
	frames = 0;
	fpsStamp = 0;
	frameHistory = [];
	start() {
		if (this.running) return;
		this.running = true;
		this.last = performance.now();
		this.lastPresent = this.last;
		this.fpsStamp = this.last;
		const tick = (now) => {
			this.raf = requestAnimationFrame(tick);
			if (!this.running) return;
			const cap = this.fpsCap;
			if (cap > 0 && now - this.lastPresent < 1e3 / cap - .4) return;
			let frame = now - this.last;
			this.last = now;
			this.lastPresent = now;
			if (frame > 50) frame = 50;
			if (frame < 0) frame = 0;
			this.frameMs = frame;
			this.frames += 1;
			if (now - this.fpsStamp >= 400) {
				this.fps = this.frames * 1e3 / (now - this.fpsStamp);
				this.frames = 0;
				this.fpsStamp = now;
			}
			this.frameHistory.push(frame);
			if (this.frameHistory.length > 72) this.frameHistory.shift();
			this.onBegin?.(frame);
			if (!this.paused) {
				this.acc += frame * this.timeScale;
				let steps = 0;
				while (this.acc >= 8.333333333333334 && steps < 12) {
					this.onFixed?.(FIXED_DT_MS / 1e3);
					this.acc -= FIXED_DT_MS;
					steps += 1;
				}
				if (steps >= 12) this.acc = 0;
			}
			const alpha = Math.max(0, Math.min(1, this.acc / FIXED_DT_MS));
			this.onRender?.(alpha, frame);
		};
		this.raf = requestAnimationFrame(tick);
	}
	stop() {
		this.running = false;
		if (this.raf) cancelAnimationFrame(this.raf);
		this.raf = 0;
	}
};
var DEFAULT_BINDS = {
	left: ["ArrowLeft", "KeyA"],
	right: ["ArrowRight", "KeyD"],
	down: ["ArrowDown", "KeyS"],
	jump: [
		"ArrowUp",
		"KeyW",
		"KeyZ",
		"Space"
	],
	run: [
		"ShiftLeft",
		"ShiftRight",
		"KeyX",
		"KeyK"
	],
	pause: ["Escape"],
	cheat: ["Backquote"]
};
var DEFAULT_SETTINGS = {
	fpsCap: 165,
	master: .85,
	music: .55,
	sfx: .8,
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
		cheat: [...DEFAULT_BINDS.cheat]
	}
};
var DEFAULT_CHEATS = {
	infiniteStar: false,
	infiniteLives: false,
	noclip: false,
	timeScale: 1,
	jumpMult: 1,
	gravity: 1,
	runMult: 1,
	hitboxes: false,
	cullGrid: false,
	spawn: null
};
var EMPTY_PAD = {
	left: false,
	right: false,
	down: false,
	up: false,
	jump: false,
	run: false,
	pause: false
};
var Input = class {
	binds = {
		left: [...DEFAULT_BINDS.left],
		right: [...DEFAULT_BINDS.right],
		down: [...DEFAULT_BINDS.down],
		jump: [...DEFAULT_BINDS.jump],
		run: [...DEFAULT_BINDS.run],
		pause: [...DEFAULT_BINDS.pause],
		cheat: [...DEFAULT_BINDS.cheat]
	};
	held = /* @__PURE__ */ new Set();
	prev = /* @__PURE__ */ new Set();
	qa = null;
	pad = { ...EMPTY_PAD };
	capture = null;
	onRebind = null;
	frame = {
		left: false,
		right: false,
		down: false,
		up: false,
		jumpHeld: false,
		jumpPressed: false,
		runHeld: false,
		runPressed: false,
		pausePressed: false,
		cheatPressed: false
	};
	attach(target) {
		const down = (e) => {
			if (this.capture) {
				e.preventDefault();
				const action = this.capture;
				this.capture = null;
				this.onRebind?.(action, e.code);
				return;
			}
			if (this.isGameCode(e.code)) e.preventDefault();
			this.held.add(e.code);
		};
		const up = (e) => {
			this.held.delete(e.code);
		};
		const blur = () => {
			this.held.clear();
		};
		window.addEventListener("keydown", down);
		window.addEventListener("keyup", up);
		window.addEventListener("blur", blur);
		target.addEventListener("contextmenu", (e) => e.preventDefault());
		return () => {
			window.removeEventListener("keydown", down);
			window.removeEventListener("keyup", up);
			window.removeEventListener("blur", blur);
		};
	}
	/** QA / touch inject. Pass null to release the override. Held until changed. */
	setQa(codes) {
		this.qa = codes;
	}
	holdTouch(code, on) {
		if (on) this.held.add(code);
		else this.held.delete(code);
	}
	isGameCode(code) {
		for (const list of Object.values(this.binds)) if (list.includes(code)) return true;
		return false;
	}
	pollPad() {
		this.pad = { ...EMPTY_PAD };
		const pads = navigator.getGamepads?.();
		if (!pads) return;
		for (const g of pads) {
			if (!g) continue;
			const ax = g.axes[0] ?? 0;
			const ay = g.axes[1] ?? 0;
			this.pad.left = this.pad.left || ax < -.35 || !!g.buttons[14]?.pressed;
			this.pad.right = this.pad.right || ax > .35 || !!g.buttons[15]?.pressed;
			this.pad.up = this.pad.up || ay < -.45 || !!g.buttons[12]?.pressed;
			this.pad.down = this.pad.down || ay > .45 || !!g.buttons[13]?.pressed;
			this.pad.jump = this.pad.jump || !!g.buttons[0]?.pressed;
			this.pad.run = this.pad.run || !!g.buttons[1]?.pressed || !!g.buttons[2]?.pressed;
			this.pad.pause = this.pad.pause || !!g.buttons[9]?.pressed;
		}
	}
	codeDown(code) {
		return this.held.has(code);
	}
	actionDown(action) {
		return this.binds[action].some((code) => this.codeDown(code));
	}
	beginFrame() {
		this.pollPad();
		const effective = /* @__PURE__ */ new Set();
		if (this.qa) for (const code of this.qa) effective.add(code);
		else {
			for (const code of this.held) effective.add(code);
			if (this.pad.left) effective.add("__padLeft");
			if (this.pad.right) effective.add("__padRight");
			if (this.pad.down) effective.add("__padDown");
			if (this.pad.up) effective.add("__padUp");
			if (this.pad.jump) effective.add("__padJump");
			if (this.pad.run) effective.add("__padRun");
			if (this.pad.pause) effective.add("__padPause");
		}
		const has = (code) => effective.has(code);
		const had = (code) => this.prev.has(code);
		const down = (action) => this.binds[action].some(has);
		const was = (action) => this.binds[action].some(had);
		const jumpHeld = down("jump") || has("__padJump");
		const runHeld = down("run") || has("__padRun");
		const pauseHeld = down("pause") || has("__padPause");
		this.frame = {
			left: down("left") || has("__padLeft"),
			right: down("right") || has("__padRight"),
			down: down("down") || has("__padDown"),
			up: has("__padUp") || has("ArrowUp") || has("KeyW"),
			jumpHeld,
			jumpPressed: jumpHeld && !(was("jump") || had("__padJump")),
			runHeld,
			runPressed: runHeld && !(was("run") || had("__padRun")),
			pausePressed: pauseHeld && !(was("pause") || had("__padPause")),
			cheatPressed: down("cheat") && !was("cheat")
		};
		this.prev = effective;
	}
};
var nextId = 1;
var Entity = class {
	id = nextId++;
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
	capture() {
		this.prevX = this.x;
		this.prevY = this.y;
	}
	renderX(alpha) {
		return this.prevX + (this.x - this.prevX) * alpha;
	}
	renderY(alpha) {
		return this.prevY + (this.y - this.prevY) * alpha;
	}
};
var Item = class extends Entity {
	kind;
	life;
	emerging = 0;
	bounces = 0;
	text = "";
	constructor(kind, x, y) {
		super();
		this.kind = kind;
		this.x = x;
		this.y = y;
		this.prevX = x;
		this.prevY = y;
		this.life = kind === "debris" || kind === "coinpop" || kind === "score" ? .55 : kind === "fireball" ? 2.4 : 12;
		if (kind === "fireball" || kind === "debris") {
			this.w = 8;
			this.h = 8;
		} else if (kind === "score") {
			this.w = 8;
			this.h = 8;
			this.life = .7;
		} else {
			this.w = 14;
			this.h = 14;
		}
	}
	step(dt) {
		this.life -= dt;
		if (this.life <= 0) {
			this.dead = true;
			return;
		}
		if (this.kind === "score") {
			this.y += this.vy * dt;
			this.vy *= .98;
			return;
		}
		if (this.emerging > 0) {
			this.emerging -= dt;
			this.y -= 16 / .36 * dt;
			this.vx = 0;
			this.vy = 0;
			return;
		}
		if (this.kind === "spark") return;
		this.vy += GRAVITY_FALL * dt;
	}
};
function itemForBlock(id) {
	switch (id) {
		case T.Q_COIN:
		case T.H_COIN:
		case T.BRICK_COIN: return "coin";
		case T.Q_BYTE:
		case T.H_BYTE: return "byte";
		case T.Q_STAR:
		case T.H_STAR: return "star";
		case T.Q_LIFE:
		case T.H_LIFE: return "life";
		default: return null;
	}
}
function blockFromItem(item) {
	switch (item) {
		case "coin": return T.Q_COIN;
		case "byte": return T.Q_BYTE;
		case "star": return T.Q_STAR;
		case "life": return T.Q_LIFE;
		case "brick": return T.BRICK;
		case "bcoin": return T.BRICK_COIN;
		case "hcoin": return T.H_COIN;
		case "hbyte": return T.H_BYTE;
		case "hstar": return T.H_STAR;
		case "hlife": return T.H_LIFE;
		default: return T.Q_COIN;
	}
}
var Enemy = class extends Entity {
	kind;
	dir = -1;
	state = "walk";
	active = false;
	hp = 1;
	timer = 0;
	homeY = 0;
	pipeX = 0;
	grace = 0;
	anim = 0;
	constructor(kind, x, y) {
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
	step(dt, world, playerX) {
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
			this.vx = this.dir * 189;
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
			const tx = Math.floor(ahead / 16);
			const ty = Math.floor(foot / 16);
			if (!isSolid(world.tile(tx, ty)) && !isSolid(world.tile(tx, ty - 1))) this.dir *= -1;
		}
		this.vx = this.dir * (this.kind === "sheller" ? 28.05 : 33);
		this.vy += GRAVITY_FALL * dt;
	}
	squash() {
		this.state = "dead";
		this.timer = .45;
		this.vx = 0;
		this.vy = 0;
		this.h = 8;
	}
	flipKill() {
		this.state = "dead";
		this.timer = 1.2;
		this.vy = -180;
		this.vx = this.dir * -40;
	}
};
var Player = class extends Entity {
	form = "small";
	mode = "card";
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
	resize() {
		const feet = this.y + this.h;
		this.w = 12;
		this.h = this.form === "small" ? 15 : 30;
		this.y = feet - this.h;
	}
	setForm(form) {
		const prev = this.form;
		this.form = form;
		if (prev === "small" !== (form === "small")) this.resize();
	}
	step(input, dt, cheats, grip, gravScale) {
		this.anim += dt;
		if (this.fireCd > 0) this.fireCd -= dt;
		if (this.invuln > 0) this.invuln -= dt;
		if (!cheats.infiniteStar && this.star > 0) this.star -= dt;
		if (cheats.infiniteStar) this.star = 99;
		this.noclip = cheats.noclip;
		this.skid = false;
		const idle = {
			shoot: false,
			jumped: false
		};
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
		let accel = (run ? RUN_ACCEL : WALK_ACCEL) * Math.max(.45, grip);
		if (!this.grounded) accel *= .62;
		const fric = 396 * grip;
		if (input.left && !input.right) {
			this.skid = this.grounded && this.vx > 36;
			const rate = this.vx > 20 ? SKID_FRICTION * Math.max(grip, .35) : accel;
			this.vx -= rate * dt;
			this.facing = -1;
		} else if (input.right && !input.left) {
			this.skid = this.grounded && this.vx < -36;
			const rate = this.vx < -20 ? SKID_FRICTION * Math.max(grip, .35) : accel;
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
			const fast = Math.abs(this.vx) > WALK_MAX * .92;
			this.vy = -(fast ? 315 : 291) * cheats.jumpMult;
			this.grounded = false;
			this.coyote = 0;
			this.jumpBuffer = 0;
			this.cutJump = false;
			jumped = true;
		} else if (!input.jumpHeld && this.vy < -40 && !this.cutJump) {
			this.vy *= .48;
			this.cutJump = true;
		}
		let g = (this.vy < 0 ? 720 : GRAVITY_FALL) * cheats.gravity * gravScale;
		if (Math.abs(this.vy) < 28) g *= .55;
		this.vy += g * dt;
		if (this.vy > 360) this.vy = 360;
		return {
			shoot: input.runPressed && this.form === "fire" && this.fireCd <= 0 && this.mode === "play",
			jumped
		};
	}
};
var INSET = 1.25;
function moveBody(b, world, dt, allowOneWay = true) {
	const res = {
		hitWall: false,
		hitCeiling: false,
		grounded: false,
		hazard: false,
		ceilY: -1
	};
	b.x += b.vx * dt;
	if (b.vx !== 0) {
		const dir = Math.sign(b.vx);
		const y0 = Math.floor((b.y + INSET) / 16);
		const y1 = Math.floor((b.y + b.h - INSET) / 16);
		if (dir > 0) {
			const x1 = Math.floor((b.x + b.w - .001) / 16);
			for (let ty = y0; ty <= y1; ty++) if (isSolid(world.tile(x1, ty))) {
				b.x = x1 * 16 - b.w;
				b.vx = 0;
				res.hitWall = true;
				break;
			}
		} else {
			const x0 = Math.floor(b.x / 16);
			for (let ty = y0; ty <= y1; ty++) if (isSolid(world.tile(x0, ty))) {
				b.x = (x0 + 1) * 16;
				b.vx = 0;
				res.hitWall = true;
				break;
			}
		}
	}
	const prevBottom = b.y + b.h;
	b.y += b.vy * dt;
	b.grounded = false;
	if (b.vy >= 0) {
		const y1 = Math.floor((b.y + b.h - .001) / 16);
		const x0 = Math.floor((b.x + INSET) / 16);
		const x1 = Math.floor((b.x + b.w - INSET) / 16);
		for (let tx = x0; tx <= x1; tx++) {
			const id = world.tile(tx, y1);
			if (isSolid(id)) {
				b.y = y1 * 16 - b.h;
				b.vy = 0;
				b.grounded = true;
				res.grounded = true;
				break;
			}
			if (allowOneWay && isOneWay(id)) {
				const top = y1 * 16;
				if (prevBottom <= top + 2) {
					b.y = top - b.h;
					b.vy = 0;
					b.grounded = true;
					res.grounded = true;
					break;
				}
			}
		}
	} else {
		const y0 = Math.floor(b.y / 16);
		const x0 = Math.floor((b.x + INSET) / 16);
		const x1 = Math.floor((b.x + b.w - INSET) / 16);
		for (let tx = x0; tx <= x1; tx++) {
			const id = world.tile(tx, y0);
			if (isSolid(id) || isHidden(id)) {
				b.y = (y0 + 1) * 16;
				b.vy = 0;
				res.hitCeiling = true;
				res.ceilY = y0;
				break;
			}
		}
	}
	const x0 = Math.floor((b.x + 1) / 16);
	const x1 = Math.floor((b.x + b.w - 1) / 16);
	const y0 = Math.floor((b.y + 1) / 16);
	const y1 = Math.floor((b.y + b.h - 1) / 16);
	for (let ty = y0; ty <= y1 && !res.hazard; ty++) for (let tx = x0; tx <= x1; tx++) if (isHazard(world.tile(tx, ty))) {
		res.hazard = true;
		break;
	}
	return res;
}
function overlap(a, b) {
	return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
/** Buckets of 4 tiles. Only entities near the query box are tested. */
var SpatialHash = class {
	cells = /* @__PURE__ */ new Map();
	clear() {
		this.cells.clear();
	}
	key(cx, cy) {
		return cy * 4096 + cx;
	}
	cellOf(px) {
		return Math.floor(px / 64);
	}
	insert(item) {
		const x0 = this.cellOf(item.x);
		const x1 = this.cellOf(item.x + item.w);
		const y0 = this.cellOf(item.y);
		const y1 = this.cellOf(item.y + item.h);
		for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) {
			const k = this.key(cx, cy);
			const list = this.cells.get(k);
			if (list) list.push(item);
			else this.cells.set(k, [item]);
		}
	}
	query(x, y, w, h, out) {
		out.length = 0;
		const seen = /* @__PURE__ */ new Set();
		const x0 = this.cellOf(x);
		const x1 = this.cellOf(x + w);
		const y0 = this.cellOf(y);
		const y1 = this.cellOf(y + h);
		for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) {
			const list = this.cells.get(this.key(cx, cy));
			if (!list) continue;
			for (const item of list) {
				if (seen.has(item)) continue;
				seen.add(item);
				out.push(item);
			}
		}
		return out;
	}
};
var SPAWNS = [
	{
		id: "gloob",
		label: "Gloob"
	},
	{
		id: "sheller",
		label: "Sheller"
	},
	{
		id: "flyer",
		label: "Moth"
	},
	{
		id: "byte",
		label: "Byte"
	},
	{
		id: "spark",
		label: "Spark"
	},
	{
		id: "star",
		label: "Star"
	},
	{
		id: "life",
		label: "1-UP"
	}
];
var CheatMenu = class {
	cheats;
	el;
	onChange = () => {};
	onForm = () => {};
	onWarp = () => {};
	constructor(parent, cheats) {
		this.cheats = cheats;
		this.el = document.createElement("aside");
		this.el.className = "stb-cheat";
		this.el.hidden = true;
		const options = [...LEVEL_ORDER, "ENDLESS"].map((id) => `<option value="${id}">${id === "NULL" ? "Null World" : id}</option>`).join("");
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
			if (target.dataset.spawn !== void 0) {
				const id = target.dataset.spawn;
				this.cheats.spawn = id === "" ? null : id;
				this.onChange();
				this.paint();
			}
		});
		this.el.addEventListener("change", (event) => {
			const target = event.target;
			if (target instanceof HTMLSelectElement && target.dataset.warp !== void 0) this.onWarp(target.value);
		});
		this.el.addEventListener("input", (event) => {
			const target = event.target;
			if (!(target instanceof HTMLInputElement)) return;
			const key = target.dataset.c;
			if (key === "infiniteStar" || key === "infiniteLives" || key === "noclip" || key === "hitboxes" || key === "cullGrid") this.cheats[key] = target.checked;
			const slider = target.dataset.s;
			if (slider === "timeScale" || slider === "jumpMult" || slider === "gravity" || slider === "runMult") this.cheats[slider] = Number(target.value) / 100;
			this.onChange();
			this.paint();
		});
		this.paint();
	}
	paint() {
		for (const input of this.el.querySelectorAll("[data-c]")) {
			const key = input.dataset.c;
			if (key === "infiniteStar" || key === "infiniteLives" || key === "noclip" || key === "hitboxes" || key === "cullGrid") input.checked = this.cheats[key];
		}
		for (const input of this.el.querySelectorAll("[data-s]")) {
			const key = input.dataset.s;
			if (key === "timeScale" || key === "jumpMult" || key === "gravity" || key === "runMult") {
				input.value = String(Math.round(this.cheats[key] * 100));
				const out = this.el.querySelector(`[data-out="${key}"]`);
				if (out) out.textContent = `${this.cheats[key].toFixed(2)}×`;
			}
		}
		for (const button of this.el.querySelectorAll("[data-spawn]")) {
			const id = button.dataset.spawn ?? "";
			const current = this.cheats.spawn ?? "";
			button.classList.toggle("is-on", id === current);
		}
	}
	toggle() {
		this.el.hidden = !this.el.hidden;
		if (!this.el.hidden) this.paint();
	}
	hide() {
		this.el.hidden = true;
	}
};
var HUD = class {
	el;
	touch;
	score;
	coins;
	world;
	time;
	lives;
	fps;
	graph;
	timeLabel;
	onTouch = null;
	constructor(parent) {
		this.el = document.createElement("div");
		this.el.className = "stb-hud";
		this.el.innerHTML = `
      <div class="stb-hud-grid">
        <span class="stb-k">TY</span>
        <span class="stb-k stb-coin-label"><i class="stb-coin"></i><b data-coins>00</b></span>
        <span class="stb-k">WORLD</span>
        <span class="stb-k" data-time-label>TIME</span>
        <span data-score>000000</span>
        <span data-lives>×3</span>
        <span data-world>1-1</span>
        <span data-time>400</span>
      </div>
      <div class="stb-telem">
        <span data-fps>165 FPS · 6.1 ms</span>
        <canvas data-graph width="120" height="28"></canvas>
      </div>`;
		parent.appendChild(this.el);
		this.score = this.q("[data-score]");
		this.coins = this.q("[data-coins]");
		this.world = this.q("[data-world]");
		this.time = this.q("[data-time]");
		this.lives = this.q("[data-lives]");
		this.fps = this.q("[data-fps]");
		this.timeLabel = this.q("[data-time-label]");
		this.graph = this.el.querySelector("canvas");
		this.touch = document.createElement("div");
		this.touch.className = "stb-touch";
		this.touch.innerHTML = `
      <div class="stb-pad">
        <button type="button" data-code="ArrowLeft" aria-label="Move left">←</button>
        <button type="button" data-code="ArrowRight" aria-label="Move right">→</button>
        <button type="button" data-code="ArrowDown" aria-label="Crouch or enter pipe">↓</button>
      </div>
      <div class="stb-pad stb-pad-right">
        <button type="button" data-code="KeyX" aria-label="Run and shoot">Run</button>
        <button type="button" data-code="Space" class="stb-jump" aria-label="Jump">Jump</button>
      </div>`;
		parent.appendChild(this.touch);
		for (const button of this.touch.querySelectorAll("button")) {
			const code = button.dataset.code ?? "";
			const down = (event) => {
				event.preventDefault();
				this.onTouch?.(code, true);
			};
			const up = (event) => {
				event.preventDefault();
				this.onTouch?.(code, false);
			};
			button.addEventListener("pointerdown", down);
			button.addEventListener("pointerup", up);
			button.addEventListener("pointercancel", up);
			button.addEventListener("pointerleave", up);
		}
	}
	q(sel) {
		const node = this.el.querySelector(sel);
		if (!(node instanceof HTMLElement)) throw new Error(`Missing HUD node ${sel}`);
		return node;
	}
	setPlayChrome(on) {
		this.el.hidden = !on;
		this.touch.hidden = !on;
	}
	update(state) {
		this.score.textContent = String(Math.max(0, Math.floor(state.score))).padStart(6, "0");
		this.coins.textContent = String(state.coins % 100).padStart(2, "0");
		this.world.textContent = state.world;
		this.lives.textContent = `×${state.lives}`;
		this.timeLabel.textContent = state.endless ? "DIST" : "TIME";
		this.time.textContent = state.endless ? String(state.distance).padStart(3, "0") : String(Math.max(0, Math.ceil(state.time))).padStart(3, "0");
		this.fps.textContent = `${Math.round(state.fps)} FPS · ${state.frameMs.toFixed(1)} ms`;
		const ctx = this.graph.getContext("2d");
		if (!ctx) return;
		const w = this.graph.width;
		const h = this.graph.height;
		ctx.clearRect(0, 0, w, h);
		ctx.fillStyle = "rgba(14,20,40,0.45)";
		ctx.fillRect(0, 0, w, h);
		const cap = 32;
		ctx.strokeStyle = "#f5c542";
		ctx.beginPath();
		ctx.moveTo(0, h - 16.6 / cap * h);
		ctx.lineTo(w, h - 16.6 / cap * h);
		ctx.stroke();
		ctx.fillStyle = "#7eb6ff";
		const hist = state.history;
		const barW = w / 72;
		hist.forEach((ms, i) => {
			const bh = Math.max(1, Math.min(h, ms / cap * h));
			ctx.fillRect(i * barW, h - bh, Math.max(1, barW - 1), bh);
		});
	}
};
var FPS = [
	{
		id: 60,
		label: "60"
	},
	{
		id: 120,
		label: "120"
	},
	{
		id: 144,
		label: "144"
	},
	{
		id: 165,
		label: "165"
	},
	{
		id: 0,
		label: "Uncapped"
	}
];
var ASPECTS = [
	"4:3",
	"16:9",
	"21:9"
];
var ACTIONS = [
	{
		id: "left",
		label: "Left"
	},
	{
		id: "right",
		label: "Right"
	},
	{
		id: "down",
		label: "Down / pipe"
	},
	{
		id: "jump",
		label: "Jump"
	},
	{
		id: "run",
		label: "Run / shoot"
	},
	{
		id: "pause",
		label: "Pause"
	},
	{
		id: "cheat",
		label: "Cheat console"
	}
];
var SettingsMenu = class {
	settings;
	input;
	el;
	onClose = () => {};
	onChange = () => {};
	listening = null;
	constructor(parent, settings, input) {
		this.settings = settings;
		this.input = input;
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
		if (fps) fps.innerHTML = FPS.map((item) => `<button type="button" data-fps-id="${item.id}">${item.label}</button>`).join("");
		if (aspect) aspect.innerHTML = ASPECTS.map((item) => `<button type="button" data-aspect-id="${item}">${item}</button>`).join("");
		if (binds) binds.innerHTML = ACTIONS.map((action) => `<div class="stb-bind"><span>${action.label}</span><button type="button" data-bind="${action.id}"></button></div>`).join("");
		this.el.addEventListener("click", (event) => {
			const target = event.target;
			if (!(target instanceof HTMLElement)) return;
			if (target.dataset.close !== void 0) {
				this.listening = null;
				this.input.capture = null;
				this.onClose();
				return;
			}
			const fpsId = target.dataset.fpsId;
			if (fpsId !== void 0) {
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
				this.input.capture = bind;
				target.textContent = "Press a key";
			}
		});
		this.el.addEventListener("input", (event) => {
			const target = event.target;
			if (!(target instanceof HTMLInputElement)) return;
			if (target.dataset.v === "master") this.settings.master = Number(target.value) / 100;
			if (target.dataset.v === "music") this.settings.music = Number(target.value) / 100;
			if (target.dataset.v === "sfx") this.settings.sfx = Number(target.value) / 100;
			if (target.dataset.mute !== void 0) this.settings.muted = target.checked;
			if (target.dataset.crt !== void 0) this.settings.crt = target.checked;
			if (target.dataset.int !== void 0) this.settings.integerScale = target.checked;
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
	paint() {
		for (const button of this.el.querySelectorAll("[data-fps-id]")) button.classList.toggle("is-on", Number(button.dataset.fpsId) === this.settings.fpsCap);
		for (const button of this.el.querySelectorAll("[data-aspect-id]")) button.classList.toggle("is-on", button.dataset.aspectId === this.settings.aspect);
		const master = this.el.querySelector("[data-v=master]");
		const music = this.el.querySelector("[data-v=music]");
		const sfx = this.el.querySelector("[data-v=sfx]");
		const mute = this.el.querySelector("[data-mute]");
		const crt = this.el.querySelector("[data-crt]");
		const integer = this.el.querySelector("[data-int]");
		if (master) master.value = String(Math.round(this.settings.master * 100));
		if (music) music.value = String(Math.round(this.settings.music * 100));
		if (sfx) sfx.value = String(Math.round(this.settings.sfx * 100));
		if (mute) mute.checked = this.settings.muted;
		if (crt) crt.checked = this.settings.crt;
		if (integer) integer.checked = this.settings.integerScale;
		for (const button of this.el.querySelectorAll("[data-bind]")) {
			const id = button.dataset.bind;
			if (!id || button === this.listening) continue;
			button.textContent = this.settings.binds[id].join(" · ");
		}
	}
	show() {
		this.paint();
		this.el.hidden = false;
	}
	hide() {
		this.el.hidden = true;
		this.listening = null;
		this.input.capture = null;
	}
};
/** Deadzone horizontal camera. Pixel-rounded so sprites never shimmer. */
var Camera = class {
	x = 0;
	shake = 0;
	viewW = viewWidth("16:9");
	viewH = 240;
	setAspect(aspect) {
		this.viewW = viewWidth(aspect);
	}
	update(focusX, levelPx) {
		const left = this.x + this.viewW * .34;
		const right = this.x + this.viewW * .52;
		if (focusX < left) this.x = focusX - this.viewW * .34;
		else if (focusX > right) this.x = focusX - this.viewW * .52;
		const max = Math.max(0, levelPx - this.viewW);
		if (this.x < 0) this.x = 0;
		if (this.x > max) this.x = max;
		if (this.shake > .2) this.shake *= .86;
		else this.shake = 0;
	}
	/** Integer scroll plus a decaying hit shake. */
	originX() {
		const j = this.shake > 0 ? Math.sin(this.shake * 18) * this.shake : 0;
		return Math.round(this.x + j);
	}
	originY() {
		const j = this.shake > 0 ? Math.cos(this.shake * 15) * this.shake * .45 : 0;
		return Math.round(j);
	}
	bump() {
		this.shake = Math.min(5, this.shake + 2.4);
	}
	contains(px, margin = 32) {
		return px > this.x - margin && px < this.x + this.viewW + margin;
	}
};
var H = 15;
function tileIndex(width, x, y) {
	return y * width + x;
}
function makeTileAccess(level) {
	return {
		get width() {
			return level.width;
		},
		height: level.height,
		tile(x, y) {
			if (y < 0 || x < 0 || x >= level.width) return T.HARD;
			if (y >= level.height) return T.EMPTY;
			return level.tiles[tileIndex(level.width, x, y)] ?? T.EMPTY;
		},
		setTile(x, y, id) {
			if (x < 0 || y < 0 || x >= level.width || y >= level.height) return;
			level.tiles[tileIndex(level.width, x, y)] = id;
		}
	};
}
function findStandY(cols, x, heightPx) {
	const col = cols[x];
	if (!col) return 32;
	for (let y = 0; y < H; y++) if (isSolid(col[y] ?? 0) || col[y] === T.PLATFORM) return y * 16 - heightPx;
	return 32;
}
function compile(id, name, json, seed = 1) {
	const cols = [];
	const enemies = [];
	const warps = [];
	let boss = false;
	const ensure = (n) => {
		while (cols.length < n) cols.push(Array(H).fill(0));
	};
	const paintGround = (x, gh, id) => {
		for (let y = H - gh; y < H; y++) cols[x][y] = id;
		if (json.ceiling) {
			cols[x][0] = T.HARD;
			cols[x][1] = T.HARD;
		}
	};
	const addCols = (n, fill) => {
		for (let i = 0; i < n; i++) {
			const x = cols.length;
			ensure(x + 1);
			fill(x);
		}
	};
	const at = (dx) => dx < 0 ? cols.length + dx : dx;
	const run = (op) => {
		switch (op.op) {
			case "ground":
				addCols(op.n, (x) => paintGround(x, op.h ?? 2, T.GROUND));
				break;
			case "gap":
				addCols(op.n, (x) => {
					if (json.ceiling) {
						cols[x][0] = T.HARD;
						cols[x][1] = T.HARD;
					}
				});
				break;
			case "lava":
				addCols(op.n, (x) => {
					cols[x][H - 1] = T.SPIKE;
					cols[x][H - 2] = T.SPIKE;
					if (json.ceiling) {
						cols[x][0] = T.HARD;
						cols[x][1] = T.HARD;
					}
				});
				break;
			case "pipe": {
				const x0 = cols.length;
				addCols(2, (x) => paintGround(x, 2, T.GROUND));
				const surface = H - 2;
				for (let i = 0; i < 2; i++) for (let k = 0; k < op.h; k++) {
					const y = surface - 1 - k;
					if (y >= (json.ceiling ? 2 : 0)) cols[x0 + i][y] = T.PIPE;
				}
				const top = surface - op.h;
				if (op.snap) {
					const snap = new Enemy("snapjaw", x0 * 16 + 1, top * 16);
					snap.pipeX = x0 * 16;
					snap.homeY = top * 16;
					snap.y = top * 16 + 16;
					enemies.push(snap);
				}
				if (op.warp) warps.push({
					tx: x0,
					ty: top,
					to: op.warp
				});
				break;
			}
			case "stairs":
			case "stairdown":
			case "pyramid": {
				const n = op.n;
				const total = op.op === "pyramid" ? n * 2 - 1 : n;
				const limit = json.ceiling ? 2 : 0;
				for (let i = 0; i < total; i++) {
					const x = cols.length;
					ensure(x + 1);
					paintGround(x, 2, T.GROUND);
					let extra = i + 1;
					if (op.op === "stairdown") extra = n - i;
					else if (op.op === "pyramid") extra = i < n ? i + 1 : total - i;
					const surface = H - 2;
					for (let k = 0; k < extra; k++) {
						const y = surface - 1 - k;
						if (y >= limit) cols[x][y] = T.HARD;
					}
				}
				break;
			}
			case "bridge":
				addCols(op.n, (x) => {
					const y = Math.max(2, Math.min(H - 2, op.y));
					cols[x][y] = T.PLATFORM;
					if (json.ceiling) {
						cols[x][0] = T.HARD;
						cols[x][1] = T.HARD;
					}
				});
				break;
			case "block": {
				const x = at(op.dx);
				if (x >= 0 && x < cols.length && op.y >= 0 && op.y < H) cols[x][op.y] = blockFromItem(op.item);
				break;
			}
			case "coins": {
				const x0 = at(op.dx);
				for (let i = 0; i < op.n; i++) {
					const x = x0 + i;
					if (x >= 0 && x < cols.length && op.y >= 0 && op.y < H && cols[x][op.y] === T.EMPTY) cols[x][op.y] = T.COIN;
				}
				break;
			}
			case "enemy": {
				const x = at(op.dx);
				if (x < 0 || x >= cols.length) break;
				const stand = findStandY(cols, x, 14);
				const enemy = new Enemy(op.kind, x * 16 + 1, op.kind === "flyer" ? stand - 58 : stand);
				enemies.push(enemy);
				break;
			}
			case "flag": {
				const x0 = cols.length;
				addCols(14, (x) => paintGround(x, 2, T.GROUND));
				const pole = x0 + 2;
				for (let y = 3; y <= 12; y++) cols[pole][y] = T.FLAG;
				for (let x = x0 + 8; x <= x0 + 11; x++) for (let y = 9; y <= 12; y++) cols[x][y] = T.CASTLE;
				break;
			}
			case "boss": {
				boss = true;
				addCols(24, (x) => paintGround(x, 2, T.GROUND));
				const x = cols.length - 8;
				const bossEnemy = new Enemy("boss", x * 16, findStandY(cols, x, 30));
				enemies.push(bossEnemy);
				break;
			}
		}
	};
	for (const op of json.ops) run(op);
	const width = Math.max(20, cols.length);
	ensure(width);
	const tiles = new Uint8Array(width * H);
	for (let x = 0; x < width; x++) for (let y = 0; y < H; y++) tiles[tileIndex(width, x, y)] = cols[x][y] ?? 0;
	const decor = [];
	if (json.theme === "meadow" || json.theme === "desert" || json.theme === "water" || json.theme === "snow" || json.theme === "sky") {
		for (let x = 6; x < width; x += 18) {
			decor.push({
				x: x * 16,
				y: 18 + x * 7 % 36,
				kind: "cloud"
			});
			decor.push({
				x: x * 16 + 80,
				y: 48 + x * 5 % 24,
				kind: "hill"
			});
		}
		for (let x = 8; x < width; x += 11) {
			const col = cols[x];
			if (col && col[H - 3] === T.EMPTY && isSolid(col[H - 2] ?? 0)) decor.push({
				x: x * 16,
				y: (H - 3) * 16,
				kind: "bush"
			});
		}
	}
	return {
		id,
		name,
		theme: json.theme,
		music: json.music,
		time: json.time,
		grip: json.grip,
		grav: json.grav,
		width,
		height: H,
		tiles,
		enemies,
		warps,
		decor,
		boss,
		endless: !!json.endless,
		seed
	};
}
function loadLevel(id) {
	if (id === "ENDLESS") return buildEndless(Date.now() % 1e5);
	const meta = levelMeta(id);
	if (!meta) throw new Error(`Unknown level ${id}`);
	return compile(meta.id, meta.name, meta.json);
}
function mulberry(seed) {
	let s = seed % 2147483646;
	if (s <= 0) s += 2147483646;
	return () => {
		s = s * 16807 % 2147483647;
		return s / 2147483647;
	};
}
function buildEndless(seed, chunks = 28) {
	const rnd = mulberry(seed || 1);
	const ops = [{
		op: "ground",
		n: 20
	}];
	for (let i = 0; i < chunks; i++) {
		const groundN = 6 + Math.floor(rnd() * (10 - Math.min(4, i / 4)));
		ops.push({
			op: "ground",
			n: groundN
		});
		if (rnd() > .45) {
			const kind = rnd() > .72 ? "flyer" : rnd() > .45 ? "sheller" : "gloob";
			ops.push({
				op: "enemy",
				dx: -3 - Math.floor(rnd() * 4),
				kind
			});
		}
		if (rnd() > .62) ops.push({
			op: "block",
			dx: -4,
			y: rnd() > .5 ? 9 : 6,
			item: rnd() > .82 ? "byte" : rnd() > .93 ? "star" : "coin"
		});
		if (i > 1 && rnd() > .42) {
			const span = Math.min(4, 1 + Math.floor(i / 6) + Math.floor(rnd() * 2));
			if (rnd() > .55) ops.push({
				op: "bridge",
				n: 3 + Math.floor(rnd() * 3),
				y: rnd() > .5 ? 11 : 12
			});
			else ops.push({
				op: "gap",
				n: span
			});
		}
		if (i % 6 === 5) ops.push({
			op: "pipe",
			h: 2 + Math.floor(rnd() * 2),
			snap: rnd() > .45
		});
	}
	return compile("ENDLESS", "Endless Compile", {
		theme: "meadow",
		music: "overworld",
		time: 0,
		grip: 1,
		grav: 1,
		endless: true,
		ops
	}, seed);
}
function appendEndless(level) {
	if (!level.endless) return;
	const extra = buildEndless((level.seed + level.width * 13) % 1000003, 8);
	const w = level.width + extra.width;
	const tiles = new Uint8Array(w * H);
	for (let y = 0; y < H; y++) {
		for (let x = 0; x < level.width; x++) tiles[tileIndex(w, x, y)] = level.tiles[tileIndex(level.width, x, y)] ?? 0;
		for (let x = 0; x < extra.width; x++) tiles[tileIndex(w, x + level.width, y)] = extra.tiles[tileIndex(extra.width, x, y)] ?? 0;
	}
	level.tiles = tiles;
	for (const enemy of extra.enemies) {
		enemy.x += level.width * 16;
		enemy.prevX = enemy.x;
		enemy.pipeX += level.width * 16;
		level.enemies.push(enemy);
	}
	for (const d of extra.decor) level.decor.push({
		...d,
		x: d.x + level.width * 16
	});
	level.width = w;
	level.seed = extra.seed + 17;
}
function spawnPlayerXY(level) {
	for (let x = 2; x < Math.min(level.width, 12); x++) for (let y = 0; y < level.height; y++) if (isSolid(level.tiles[tileIndex(level.width, x, y)] ?? 0)) return {
		x: x * 16,
		y: y * 16 - 15
	};
	return {
		x: 48,
		y: 160
	};
}
function stampFlag(level, tx) {
	for (let y = 3; y <= 12; y++) if (tx >= 0 && tx < level.width) level.tiles[tileIndex(level.width, tx, y)] = T.FLAG;
}
var BEST_KEY = "stb-best-score";
var SETTINGS_KEY = "stb-settings-v1";
function loadSettings() {
	const settings = {
		...DEFAULT_SETTINGS,
		binds: {
			left: [...DEFAULT_SETTINGS.binds.left],
			right: [...DEFAULT_SETTINGS.binds.right],
			down: [...DEFAULT_SETTINGS.binds.down],
			jump: [...DEFAULT_SETTINGS.binds.jump],
			run: [...DEFAULT_SETTINGS.binds.run],
			pause: [...DEFAULT_SETTINGS.binds.pause],
			cheat: [...DEFAULT_SETTINGS.binds.cheat]
		}
	};
	try {
		const raw = localStorage.getItem(SETTINGS_KEY);
		if (!raw) return settings;
		const parsed = JSON.parse(raw);
		if (typeof parsed !== "object" || parsed === null) return settings;
		const rec = parsed;
		if (rec.fpsCap === 0 || rec.fpsCap === 60 || rec.fpsCap === 120 || rec.fpsCap === 144 || rec.fpsCap === 165) settings.fpsCap = rec.fpsCap;
		if (typeof rec.master === "number") settings.master = rec.master;
		if (typeof rec.music === "number") settings.music = rec.music;
		if (typeof rec.sfx === "number") settings.sfx = rec.sfx;
		if (typeof rec.muted === "boolean") settings.muted = rec.muted;
		if (rec.aspect === "4:3" || rec.aspect === "16:9" || rec.aspect === "21:9") settings.aspect = rec.aspect;
		if (typeof rec.crt === "boolean") settings.crt = rec.crt;
		if (typeof rec.integerScale === "boolean") settings.integerScale = rec.integerScale;
		if (rec.binds && typeof rec.binds === "object") for (const key of Object.keys(settings.binds)) {
			const value = rec.binds[key];
			if (Array.isArray(value) && value.every((item) => typeof item === "string")) settings.binds[key] = value;
		}
	} catch {}
	return settings;
}
var Engine = class {
	input = new Input();
	player = new Player();
	loop = new GameLoop();
	assets = new AssetLoader();
	camera = new Camera();
	hash = new SpatialHash();
	near = [];
	app = null;
	host = null;
	stageEl = null;
	detachInput = null;
	resizeObs = null;
	settings = loadSettings();
	cheats = { ...DEFAULT_CHEATS };
	menu;
	settingsMenu;
	cheatsMenu;
	hud;
	flow;
	level = null;
	access = null;
	items = [];
	phase = "menu";
	score = 0;
	coins = 0;
	lives = 3;
	timeLeft = 400;
	cardT = 0;
	deadT = 0;
	walkT = 0;
	bonusArmed = false;
	shellCombo = 0;
	maxTile = 0;
	clock = 0;
	bumps = /* @__PURE__ */ new Map();
	brickCoins = /* @__PURE__ */ new Map();
	tileSprites = /* @__PURE__ */ new Map();
	enemySprites = /* @__PURE__ */ new Map();
	itemSprites = /* @__PURE__ */ new Map();
	decorSprites = [];
	playerSprite = null;
	debug = null;
	worldLayer = null;
	reduced = false;
	booted = false;
	async mount(host) {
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
			autoStart: false
		};
		try {
			await this.app.init({
				...base,
				preference: "webgl"
			});
		} catch {
			this.app = new Application();
			await this.app.init({
				...base,
				preference: "canvas"
			});
		}
		this.app.ticker.stop();
		this.stageEl.appendChild(this.app.canvas);
		this.worldLayer = new Container();
		this.app.stage.addChild(this.worldLayer);
		this.debug = new Graphics();
		this.app.stage.addChild(this.debug);
		this.playerSprite = new Sprite(this.assets.get("ty-small-0"));
		this.playerSprite.roundPixels = true;
		this.playerSprite.anchor.set(.5, 1);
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
			if (this.level) this.load(this.level.id, {
				keep: true,
				form: "small"
			});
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
		if (new URLSearchParams(window.location.search).get("qa") === "1") this.startRun("1-1");
		const unlock = () => this.assets.audio.unlock();
		host.addEventListener("pointerdown", unlock);
		window.addEventListener("keydown", unlock);
	}
	destroy() {
		this.loop.stop();
		this.resizeObs?.disconnect();
		this.detachInput?.();
		this.app?.canvas.removeEventListener("pointerdown", this.onCanvas);
		this.app?.destroy(true);
		this.app = null;
		if (this.host) this.host.replaceChildren();
		delete window.__controlsTest;
	}
	installProbe() {
		window.__controlsTest = {
			getYaw: () => this.player.facing >= 0 ? 0 : Math.PI,
			getSpeed: () => this.player.vx,
			getX: () => this.player.x,
			setKeys: (codes) => this.input.setQa(codes),
			debug: () => ({
				x: this.player.x,
				y: this.player.y,
				vx: this.player.vx,
				vy: this.player.vy,
				mode: this.player.mode,
				grounded: this.player.grounded,
				left: this.input.frame.left,
				right: this.input.frame.right
			})
		};
	}
	onCanvas = (event) => {
		if (!this.cheats.spawn || !this.level || !this.app) return;
		if (this.phase !== "play") return;
		const rect = this.app.canvas.getBoundingClientRect();
		if (rect.width < 1 || rect.height < 1) return;
		const x = (event.clientX - rect.left) / rect.width * this.camera.viewW + this.camera.x;
		const y = (event.clientY - rect.top) / rect.height * this.camera.viewH;
		this.spawnKind(this.cheats.spawn, x, y);
	};
	showMenu() {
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
	startRun(id) {
		this.score = 0;
		this.coins = 0;
		this.lives = 3;
		this.load(id, { form: "small" });
	}
	load(id, opts = {}) {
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
	applySettings() {
		this.loop.fpsCap = this.settings.fpsCap;
		this.input.binds = this.settings.binds;
		this.camera.setAspect(this.settings.aspect);
		this.assets.audio.setVolumes(this.settings.master, this.settings.music, this.settings.sfx, this.settings.muted);
		this.host?.classList.toggle("is-crt", this.settings.crt);
		localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
		this.layout();
	}
	layout() {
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
	beginFrame() {
		this.input.beginFrame();
		this.loop.timeScale = this.cheats.timeScale;
		const frame = this.input.frame;
		if (frame.cheatPressed && this.phase !== "menu" && this.phase !== "gameover" && this.phase !== "ending") this.cheatsMenu.toggle();
		if (frame.pausePressed && this.input.capture === null) {
			if (!this.settingsMenu.el.hidden) {
				this.settingsMenu.hide();
				return;
			}
			if (this.phase === "play" || this.phase === "clear") this.pause();
			else if (this.phase === "pause") this.resume();
		}
	}
	pause() {
		this.phase = "pause";
		this.loop.paused = true;
		this.flow.pause.hidden = false;
	}
	resume() {
		this.flow.pause.hidden = true;
		this.settingsMenu.hide();
		this.phase = this.player.mode === "play" || this.player.mode === "card" ? "play" : "clear";
		if (this.player.mode === "card") this.phase = "card";
		if (this.player.mode === "pole" || this.player.mode === "walk" || this.player.mode === "bonus") this.phase = "clear";
		if (this.player.mode === "play") this.phase = "play";
		this.loop.paused = false;
	}
	step(dt) {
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
		const world = access;
		const action = this.player.step(this.input.frame, dt, this.cheats, level.grip, level.grav);
		if (action.jumped) this.assets.audio.jump();
		if (this.player.mode === "grow") return;
		if (this.phase === "dead") {
			this.deadT -= dt;
			if (this.player.y > 320) this.player.vy = Math.min(this.player.vy, 40);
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
		const maxX = level.width * 16 - this.player.w;
		if (this.player.x > maxX && !this.player.noclip) {
			this.player.x = maxX;
			this.player.vx = Math.min(0, this.player.vx);
		}
		if (!this.player.noclip && this.player.y > 256) {
			this.die();
			return;
		}
		if (this.player.star > 0 && this.assets.audio) {}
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
				if (moveBody(enemy, world, dt, false).hitWall && enemy.state !== "shell") enemy.dir *= -1;
				if (enemy.y > 272) enemy.dead = true;
			}
			if (enemy.kind === "boss" && enemy.timer < .4 && enemy.grounded && Math.random() < dt * .9) {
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
			const tile = Math.floor(this.player.x / 16);
			if (tile > this.maxTile) {
				this.score += (tile - this.maxTile) * 10;
				this.maxTile = tile;
			}
			if (this.player.x > (level.width - 36) * 16) appendEndless(level);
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
	stepClear(dt, world) {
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
				this.walkT = .45;
			} else {
				this.walkT -= dt;
				if (this.walkT <= 0) this.advance();
			}
		}
	}
	beginBonus() {
		this.player.mode = "bonus";
		this.player.vx = 0;
		this.bonusArmed = false;
		this.assets.audio.stopMusic();
		this.assets.audio.clear();
	}
	advance() {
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
	afterDeath() {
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
		this.load(this.level.id, {
			keep: true,
			form: "small"
		});
	}
	die() {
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
	hurt() {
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
	tryFire() {
		if ((this.items.some((item) => item.kind === "fireball" && !item.dead) ? this.items.filter((item) => item.kind === "fireball" && !item.dead).length : 0) >= 2) return;
		const ball = new Item("fireball", this.player.x + (this.player.facing > 0 ? this.player.w : -6), this.player.y + 6);
		ball.vx = this.player.facing * 220;
		ball.vy = 30;
		this.items.push(ball);
		this.player.fireCd = .22;
		this.assets.audio.fire();
	}
	bonk(ty) {
		if (!this.access || ty < 0) return;
		const x0 = Math.floor((this.player.x + 1) / 16);
		const x1 = Math.floor((this.player.x + this.player.w - 1) / 16);
		for (let tx = x0; tx <= x1; tx++) this.hitBlock(tx, ty);
	}
	hitBlock(tx, ty) {
		if (!this.access) return;
		const id = this.access.tile(tx, ty);
		const key = `${tx},${ty}`;
		if (isQuery(id) || isHidden(id)) {
			const kind = itemForBlock(id);
			this.access.setTile(tx, ty, T.USED);
			this.bumps.set(key, 10);
			if (kind === "coin") this.awardCoin(tx, ty);
			else if (kind === "byte" || kind === "star" || kind === "life") this.spawnItem(kind, tx * 16 + 1, ty * 16);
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
	awardCoin(tx, ty) {
		this.coins += 1;
		this.score += 200;
		const pop = new Item("coinpop", tx * 16, ty * 16 - 10);
		pop.vy = -70;
		this.items.push(pop);
		this.assets.audio.coin();
		if (this.coins >= 100) {
			this.coins = 0;
			this.lives += 1;
			this.assets.audio.oneUp();
		}
	}
	spawnItem(kind, x, y) {
		const item = new Item(kind, x, y);
		item.emerging = .36;
		this.items.push(item);
	}
	burst(tx, ty) {
		for (const vx of [
			-80,
			80,
			-40,
			40
		]) {
			const bit = new Item("debris", tx * 16 + 4, ty * 16);
			bit.vx = vx;
			bit.vy = -160 - Math.random() * 40;
			this.items.push(bit);
		}
	}
	spawnKind(kind, x, y) {
		if (!this.level) return;
		if (kind === "gloob" || kind === "sheller" || kind === "flyer") {
			const enemy = new Enemy(kind, x, y);
			enemy.active = true;
			this.level.enemies.push(enemy);
			return;
		}
		const item = new Item({
			byte: "byte",
			spark: "spark",
			star: "star",
			life: "life"
		}[kind], x, y);
		if (kind === "byte" || kind === "life") item.vx = 48;
		if (kind === "star") item.vx = 70;
		this.items.push(item);
	}
	spitOrb(boss) {
		if (!this.level) return;
		const orb = new Enemy("orb", boss.x + 8, boss.y + 10);
		orb.active = true;
		orb.vx = this.player.x < boss.x ? -90 : 90;
		orb.vy = -20;
		orb.timer = 3;
		this.level.enemies.push(orb);
	}
	fight() {
		if (!this.level || this.player.mode !== "play") return;
		this.hash.clear();
		for (const enemy of this.level.enemies) if (!enemy.dead && enemy.active && enemy.state !== "dead") this.hash.insert(enemy);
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
	stomp(enemy) {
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
	kick(enemy) {
		enemy.state = "slide";
		enemy.dir = this.player.x < enemy.x ? 1 : -1;
		enemy.grace = .16;
		enemy.vx = enemy.dir * 200;
		this.assets.audio.kick();
		this.score += 100;
	}
	damageEnemy(enemy, stompBounce) {
		if (enemy.kind === "boss") {
			if (enemy.grace > 0) return;
			enemy.hp -= 1;
			enemy.grace = .45;
			this.score += 1e3;
			if (stompBounce) this.player.vy = -STOMP_BOUNCE;
			if (enemy.hp <= 0) {
				enemy.flipKill();
				if (this.level) stampFlag(this.level, Math.floor(enemy.x / 16) - 3);
				this.assets.audio.clear();
			}
			return;
		}
		if (enemy.kind === "orb" || enemy.kind === "flyer" || enemy.kind === "snapjaw") enemy.flipKill();
		else enemy.squash();
		this.score += 100;
	}
	stepItems(dt, world) {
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
			if (item.y > 280 && item.kind !== "debris") item.dead = true;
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
	takeItem(item) {
		if (item.kind === "byte") {
			if (this.player.form === "small") {
				this.player.setForm("super");
				this.player.mode = "grow";
				this.player.growT = .42;
			} else this.score += 1e3;
			this.assets.audio.power();
			item.dead = true;
		} else if (item.kind === "spark") {
			const grew = this.player.form === "small";
			this.player.setForm("fire");
			if (grew) {
				this.player.mode = "grow";
				this.player.growT = .42;
			} else this.score += 1e3;
			this.assets.audio.power();
			item.dead = true;
		} else if (item.kind === "star") {
			this.player.star = Math.max(this.player.star, 10);
			this.assets.audio.power();
			this.assets.audio.playMusic("star");
			item.dead = true;
		} else if (item.kind === "life") {
			this.lives += 1;
			this.score += 1e3;
			this.assets.audio.oneUp();
			item.dead = true;
		}
	}
	collectCoins() {
		if (!this.access || this.player.mode !== "play") return;
		const x0 = Math.floor(this.player.x / 16);
		const x1 = Math.floor((this.player.x + this.player.w) / 16);
		const y0 = Math.floor(this.player.y / 16);
		const y1 = Math.floor((this.player.y + this.player.h) / 16);
		for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (this.access.tile(tx, ty) === T.COIN) {
			this.access.setTile(tx, ty, T.EMPTY);
			this.awardCoin(tx, ty);
		}
	}
	tryWarp() {
		if (!this.level || !this.input.frame.down || !this.player.grounded || this.player.mode !== "play") return false;
		const feet = this.player.y + this.player.h;
		for (const warp of this.level.warps) {
			const top = warp.ty * 16;
			const left = warp.tx * 16;
			if (Math.abs(feet - top) < 8 && this.player.x < left + 32 && this.player.x + this.player.w > left) {
				this.load(warp.to, { keep: true });
				return true;
			}
		}
		return false;
	}
	tryFlag() {
		if (!this.access || this.player.mode !== "play" || !this.level) return;
		const x0 = Math.floor(this.player.x / 16);
		const x1 = Math.floor((this.player.x + this.player.w) / 16);
		const y0 = Math.floor(this.player.y / 16);
		const y1 = Math.floor((this.player.y + this.player.h) / 16);
		for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (this.access.tile(tx, ty) === T.FLAG) {
			this.player.mode = "pole";
			this.player.poleX = tx * 16 + 2;
			this.player.x = this.player.poleX;
			this.player.vx = 0;
			this.phase = "clear";
			this.assets.audio.stopMusic();
			return;
		}
	}
	starTheme = false;
	syncStarMusic() {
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
	rememberBest() {
		const prev = Number(localStorage.getItem(BEST_KEY) ?? "0") || 0;
		if (this.score > prev) localStorage.setItem(BEST_KEY, String(Math.floor(this.score)));
	}
	draw(alpha) {
		this.assets.audio.update();
		if (!this.app || !this.level || !this.worldLayer || !this.playerSprite || !this.debug) {
			this.paintHud();
			return;
		}
		if (this.phase === "menu" || this.phase === "gameover" || this.phase === "ending") return;
		const level = this.level;
		const focus = this.player.renderX(alpha) + this.player.w / 2;
		this.camera.update(focus, level.width * 16);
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
	paintHud() {
		if (!this.hud || this.phase === "menu") return;
		const endless = !!this.level?.endless;
		this.hud.update({
			score: this.score,
			coins: this.coins,
			world: this.level ? this.level.id === "NULL" ? "-1" : this.level.id === "ENDLESS" ? "∞" : this.level.id : "1-1",
			time: this.timeLeft,
			lives: this.lives,
			fps: this.loop.fps,
			frameMs: this.loop.frameMs,
			history: this.loop.frameHistory,
			endless,
			distance: endless ? Math.floor(this.player.x / 16) : 0
		});
	}
	drawDecor(level, camX, camY) {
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
			const parallax = decor.kind === "cloud" ? .45 : decor.kind === "hill" ? .8 : 1;
			sprite.x = Math.round(decor.x - camX * parallax);
			sprite.y = Math.round(decor.y - camY);
		}
	}
	drawTiles(level, camX, camY) {
		const x0 = Math.max(0, Math.floor(camX / 16) - 1);
		const x1 = Math.min(level.width - 1, Math.ceil((camX + this.camera.viewW) / 16) + 1);
		const seen = /* @__PURE__ */ new Set();
		const coinFrame = Math.floor(this.clock * 10) % 4;
		for (let ty = 0; ty < level.height; ty++) for (let tx = x0; tx <= x1; tx++) {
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
			sprite.x = tx * 16 - camX;
			sprite.y = ty * 16 - camY - (this.bumps.get(key) ?? 0);
		}
		for (const [key, sprite] of this.tileSprites) if (!seen.has(key)) {
			sprite.destroy();
			this.tileSprites.delete(key);
		}
	}
	tileTexture(level, tx, ty, id, coinFrame) {
		const theme = level.theme;
		if (id === T.COIN) return this.assets.get(`coin-${coinFrame}`);
		if (id === T.GROUND) return this.assets.get(`${theme}-ground`);
		if (id === T.BRICK || id === T.BRICK_COIN) return this.assets.get(`${theme}-brick`);
		if (isQuery(id)) return this.assets.get(`${theme}-question`);
		if (id === T.USED) return this.assets.get(`${theme}-used`);
		if (id === T.PIPE) {
			const left = tx > 0 ? level.tiles[ty * level.width + tx - 1] ?? 0 : 0;
			return this.assets.get(left === T.PIPE ? `${theme}-pipe-r` : `${theme}-pipe-l`);
		}
		if (id === T.PLATFORM) return this.assets.get(`${theme}-platform`);
		if (id === T.SPIKE) return this.assets.get(`${theme}-spike`);
		if (id === T.FLAG) {
			const above = ty > 0 ? level.tiles[(ty - 1) * level.width + tx] ?? 0 : 0;
			return this.assets.get(above === T.FLAG ? `${theme}-flag` : `${theme}-flagtop`);
		}
		if (id === T.CASTLE) return this.assets.get(`${theme}-castle`);
		if (id === T.HARD) return this.assets.get(`${theme}-hard`);
		return this.assets.get(`${theme}-ground`);
	}
	drawEntities(alpha, camX, camY) {
		const aliveE = /* @__PURE__ */ new Set();
		for (const enemy of this.level?.enemies ?? []) {
			if (enemy.dead) continue;
			if (!enemy.active && enemy.x > this.camera.x + this.camera.viewW + 32) continue;
			aliveE.add(enemy.id);
			const sprite = this.ensure(this.enemySprites, enemy.id);
			sprite.texture = this.enemyTexture(enemy);
			sprite.anchor.set(.5, 1);
			sprite.scale.x = enemy.dir >= 0 ? 1 : -1;
			if (enemy.kind === "flyer" || enemy.kind === "orb") sprite.scale.x = 1;
			sprite.x = Math.round(enemy.renderX(alpha) + enemy.w / 2 - camX);
			sprite.y = Math.round(enemy.renderY(alpha) + enemy.h - camY);
			sprite.visible = true;
			sprite.alpha = enemy.kind === "boss" && enemy.grace > 0 && Math.floor(this.clock * 20) % 2 === 0 ? .45 : 1;
		}
		for (const [id, sprite] of this.enemySprites) if (!aliveE.has(id)) {
			sprite.destroy();
			this.enemySprites.delete(id);
		}
		const aliveI = /* @__PURE__ */ new Set();
		for (const item of this.items) {
			if (item.dead) continue;
			aliveI.add(item.id);
			const sprite = this.ensure(this.itemSprites, item.id);
			sprite.texture = this.itemTexture(item);
			sprite.anchor.set(.5, 1);
			sprite.scale.x = 1;
			sprite.x = Math.round(item.renderX(alpha) + item.w / 2 - camX);
			sprite.y = Math.round(item.renderY(alpha) + item.h - camY);
			sprite.visible = true;
		}
		for (const [id, sprite] of this.itemSprites) if (!aliveI.has(id)) {
			sprite.destroy();
			this.itemSprites.delete(id);
		}
	}
	ensure(map, id) {
		let sprite = map.get(id);
		if (!sprite) {
			sprite = new Sprite();
			sprite.roundPixels = true;
			this.app?.stage.addChild(sprite);
			map.set(id, sprite);
		}
		return sprite;
	}
	enemyTexture(enemy) {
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
	itemTexture(item) {
		if (item.kind === "coinpop") return this.assets.get(`coin-${Math.floor(this.clock * 12) % 4}`);
		if (item.kind === "fireball") return this.assets.get("fireball");
		if (item.kind === "debris") return this.assets.get("debris");
		if (item.kind === "spark") return this.assets.get("spark");
		if (item.kind === "star") return this.assets.get("star");
		if (item.kind === "life") return this.assets.get("life");
		return this.assets.get("byte");
	}
	drawPlayer(alpha, camX, camY) {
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
		sprite.visible = !(this.player.invuln > 0 && Math.floor(this.clock * 16) % 2 === 0);
		if (this.player.star > 0) {
			const tints = [
				16777215,
				16769658,
				10475263,
				16752328
			];
			sprite.tint = tints[Math.floor(this.clock * 14) % tints.length] ?? 16777215;
		} else sprite.tint = 16777215;
	}
	drawDebug(camX, camY) {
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
			g.stroke({
				width: 1,
				color: 3801008,
				alpha: .35
			});
		}
		if (!this.cheats.hitboxes) return;
		const box = (x, y, w, h, color) => {
			g.rect(Math.round(x - camX), Math.round(y - camY), w, h).stroke({
				width: 1,
				color,
				alpha: .9
			});
		};
		box(this.player.x, this.player.y, this.player.w, this.player.h, 6094714);
		for (const enemy of this.level.enemies) {
			if (!enemy.active) continue;
			box(enemy.x, enemy.y, enemy.w, enemy.h, 16733559);
		}
		const x0 = Math.max(0, Math.floor(camX / 16) - 1);
		const x1 = Math.min(this.level.width - 1, Math.ceil((camX + this.camera.viewW) / 16) + 1);
		for (let ty = 0; ty < this.level.height; ty++) for (let tx = x0; tx <= x1; tx++) {
			const id = this.level.tiles[ty * this.level.width + tx] ?? 0;
			if (isSolid(id) || id === T.PLATFORM) box(tx * 16, ty * 16, 16, 16, 8304383);
		}
	}
	clearSprites() {
		for (const sprite of this.tileSprites.values()) sprite.destroy();
		this.tileSprites.clear();
		for (const sprite of this.enemySprites.values()) sprite.destroy();
		this.enemySprites.clear();
		for (const sprite of this.itemSprites.values()) sprite.destroy();
		this.itemSprites.clear();
		for (const sprite of this.decorSprites) sprite.destroy();
		this.decorSprites = [];
	}
};
function startGame(host) {
	const engine = new Engine();
	engine.mount(host).catch((error) => {
		const message = error instanceof Error ? error.message : "The game failed to start.";
		host.replaceChildren();
		const p = document.createElement("p");
		p.className = "stb-boot-error";
		p.textContent = message;
		host.appendChild(p);
	});
	return () => engine.destroy();
}
//#endregion
export { startGame, main_BV4iGMsv_exports as t };

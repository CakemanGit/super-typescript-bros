import { Engine } from "@/game/core/Engine";

declare global {
  interface Window {
    __controlsTest?: {
      getYaw: () => number;
      getSpeed: () => number;
      getX: () => number;
      setKeys: (codes: string[]) => void;
      debug: () => {
        x: number;
        y: number;
        vx: number;
        vy: number;
        mode: string;
        grounded: boolean;
        left: boolean;
        right: boolean;
      };
    };
  }
}

export function startGame(host: HTMLElement): () => void {
  const engine = new Engine();
  void engine.mount(host).catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "The game failed to start.";
    host.replaceChildren();
    const p = document.createElement("p");
    p.className = "stb-boot-error";
    p.textContent = message;
    host.appendChild(p);
  });
  return () => engine.destroy();
}

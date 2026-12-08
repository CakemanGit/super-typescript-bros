import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import type { startGame as StartGame } from "@/game/main";
import { menuShellHtml } from "@/game/ui/MainMenu";

// Kick the Pixi chunk off as soon as this route module evaluates in the browser,
// in parallel with the framework bundle. Never import it during SSR.
const gameReady: Promise<{ startGame: typeof StartGame } | null> =
  typeof window === "undefined" ? Promise.resolve(null) : import("@/game/main");

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    void gameReady.then((mod) => {
      if (cancelled || !mod || !ref.current) return;
      stop = mod.startGame(ref.current);
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div ref={ref} className="stb-root">
      <div className="stb-stage" hidden>
        <canvas />
      </div>
      <section className="stb-screen stb-menu" dangerouslySetInnerHTML={{ __html: menuShellHtml() }} />
    </div>
  );
}

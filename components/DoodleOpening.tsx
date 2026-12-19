"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SESSION_KEY = "doodle-opening-seen";
const DRAW_MS = 2050;
const FADE_MS = 520;

/**
 * First-load signature: a pencil sketch of the studio draws itself on cream
 * paper, then fades into the finished chair-POV frame underneath.
 * Runs once per session, skips on click/keypress, and never runs for
 * reduced-motion visitors (also hidden pre-paint via data-intro in layout).
 * The hero underneath stays in the accessibility tree the whole time.
 */
export default function DoodleOpening() {
  const [phase, setPhase] = useState<"drawing" | "fading" | "done">("drawing");
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Private mode: the intro simply replays next load.
    }
    setPhase((p) => (p === "done" ? p : "fading"));
    timers.current.push(window.setTimeout(() => setPhase("done"), FADE_MS));
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      const raf = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(raf);
    }
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // See above.
    }
    timers.current.push(window.setTimeout(finish, DRAW_MS));
    const onKey = () => finish();
    window.addEventListener("keydown", onKey);
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("keydown", onKey);
    };
  }, [finish]);

  if (phase === "done") return null;

  const stroke = (delay: number) => ({ "--d": `${delay}ms` }) as React.CSSProperties;

  return (
    <div
      className={`doodle-opening${phase === "fading" ? " is-fading" : ""}`}
      onPointerDown={finish}
    >
      <svg
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Room shell and window */}
        <g className="draw" style={stroke(0)}>
          <path pathLength={1} d="M90 120 L1510 95 L1530 880 L70 905 Z" />
          <path
            pathLength={1}
            d="M210 190 h380 v360 h-380 Z M215 265 h370 M212 340 h375 M218 415 h368 M400 192 v355"
          />
        </g>
        {/* Monitors */}
        <g className="draw" style={stroke(280)}>
          <path
            pathLength={1}
            d="M255 470 h330 v215 h-330 Z M605 462 h345 v222 h-345 Z"
          />
          <path
            pathLength={1}
            d="M295 530 h150 M295 585 h215 M650 525 h175 M650 580 h120"
          />
          <path pathLength={1} d="M410 685 v42 M770 684 v44" />
        </g>
        {/* Desk */}
        <g className="draw" style={stroke(560)}>
          <path pathLength={1} d="M140 735 h1330 M205 735 v140 M1405 735 v138" />
          <path pathLength={1} d="M330 712 h300 M1010 714 h180" />
        </g>
        {/* Chair, bottom centre — where the visitor sits */}
        <g className="draw" style={stroke(820)}>
          <path
            pathLength={1}
            d="M655 985 v-215 q0 -38 42 -40 h215 q42 2 42 40 v215 M655 845 h299 M700 730 v-52 h210 v52"
          />
        </g>
        {/* Lamp */}
        <g className="draw accent" style={stroke(1080)}>
          <path pathLength={1} d="M1035 735 q-8 -150 62 -225 q48 -52 128 -58" />
          <path
            pathLength={1}
            d="M1195 420 l95 62 -118 34 Z M1120 545 l-28 52 M1180 540 l6 58"
          />
        </g>
        {/* Film camera on tripod */}
        <g className="draw" style={stroke(1340)}>
          <path
            pathLength={1}
            d="M1245 520 h235 v150 h-235 Z M1245 555 l-85 28 4 62 81 18 M1330 520 v-42 h95 v42"
          />
          <path
            pathLength={1}
            d="M1362 670 l-78 235 M1362 670 l6 238 M1362 670 l92 232"
          />
          <circle pathLength={1} cx={1405} cy={595} r={34} />
        </g>
        {/* Automation nodes */}
        <g className="draw accent" style={stroke(1600)}>
          <circle pathLength={1} cx={1335} cy={300} r={27} />
          <circle pathLength={1} cx={1452} cy={238} r={21} />
          <circle pathLength={1} cx={1438} cy={385} r={23} />
          <path pathLength={1} d="M1335 300 L1452 238 L1438 385 L1335 300" />
        </g>
        {/* Plant and rug */}
        <g className="draw" style={stroke(1780)}>
          <path
            pathLength={1}
            d="M150 905 v-95 h105 v95 M202 810 q-55 -95 -18 -175 M202 810 q8 -120 72 -168 M202 810 q48 -82 118 -92"
          />
          <path pathLength={1} d="M470 935 h660" />
        </g>
      </svg>
      <p className="doodle-opening-note hand" aria-hidden="true">
        first, a doodle
      </p>
      <button type="button" className="doodle-skip" onClick={finish}>
        Skip intro
      </button>
    </div>
  );
}

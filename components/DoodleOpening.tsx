"use client";

import Image from "next/image";

export type IntroPhase = "paper" | "lowpoly" | "fading" | "done";

/**
 * The opening shot, in three layers over the live hero canvas:
 *   paper   — a pencil sketch of the studio draws itself on cream paper
 *   lowpoly — the same drawing becomes the Blender low-poly room
 *   fading  — the low-poly room dissolves into the cinematic night room
 * No cut: each layer crossfades and settles in scale over the next, and
 * the low-poly still shares the chair-POV composition of the final frame,
 * so the room appears to come alive rather than change picture.
 * Timing and skipping live in HeroRoom; this only renders the layers.
 */
export default function DoodleOpening({
  phase,
  onSkip,
}: {
  phase: IntroPhase;
  onSkip: () => void;
}) {
  if (phase === "done") return null;

  const stroke = (delay: number) => ({ "--d": `${delay}ms` }) as React.CSSProperties;

  return (
    <div
      className={`doodle-opening phase-${phase}`}
      onPointerDown={onSkip}
      aria-hidden={phase === "fading" || undefined}
    >
      {/* Layer 2: the low-poly room, revealed as the paper fades */}
      <Image
        className="intro-lowpoly"
        src="/studio/lowpoly-center.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
      />

      {/* Layer 1: paper and pencil */}
      <div className="intro-paper">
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
          <g className="draw" style={stroke(240)}>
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
          {/* Desk and phone */}
          <g className="draw" style={stroke(480)}>
            <path pathLength={1} d="M140 735 h1330 M205 735 v140 M1405 735 v138" />
            <path pathLength={1} d="M330 712 h300 M1010 714 h180" />
            <path pathLength={1} d="M1215 640 h52 v95 h-52 Z M1232 712 h18" />
          </g>
          {/* Chair, bottom centre — where the visitor sits */}
          <g className="draw" style={stroke(700)}>
            <path
              pathLength={1}
              d="M655 985 v-215 q0 -38 42 -40 h215 q42 2 42 40 v215 M655 845 h299 M700 730 v-52 h210 v52"
            />
          </g>
          {/* Lamp */}
          <g className="draw accent" style={stroke(920)}>
            <path pathLength={1} d="M1035 735 q-8 -150 62 -225 q48 -52 128 -58" />
            <path
              pathLength={1}
              d="M1195 420 l95 62 -118 34 Z M1120 545 l-28 52 M1180 540 l6 58"
            />
          </g>
          {/* Film camera on tripod */}
          <g className="draw" style={stroke(1140)}>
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
          <g className="draw accent" style={stroke(1360)}>
            <circle pathLength={1} cx={1335} cy={300} r={27} />
            <circle pathLength={1} cx={1452} cy={238} r={21} />
            <circle pathLength={1} cx={1438} cy={385} r={23} />
            <path pathLength={1} d="M1335 300 L1452 238 L1438 385 L1335 300" />
          </g>
          {/* Plant and rug */}
          <g className="draw" style={stroke(1520)}>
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
        <p className="doodle-signature hand" aria-hidden="true">
          — Sahil
        </p>
      </div>

      <button type="button" className="doodle-skip" onClick={onSkip}>
        Skip intro
      </button>
    </div>
  );
}

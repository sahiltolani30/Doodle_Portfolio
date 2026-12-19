"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { DOODLE_LIMITS, type DoodleStroke, type DoodleSubmission } from "@/lib/doodle";

/**
 * Leave-a-doodle wall.
 *
 * Honest by design: there is no backend or contact automation wired up yet,
 * so a submission is saved only in this browser (localStorage) and the page
 * says exactly that. The matching API contract already exists at
 * app/api/doodle/route.ts; when storage + moderation are connected, submit()
 * gains a POST and the message changes — until then we never claim a server
 * received something it would discard.
 */

const STORAGE_KEY = "sahil-doodle-wall-v1";
const PAPER_W = 960;
const PAPER_H = 600;
const COLORS = { ink: "#17242a", pencil: "#ed4d22" } as const;

type SavedDoodle = DoodleSubmission & { savedAt: string };

/** Hand-drawn sample marks, labelled as samples — not visitor work. */
const SAMPLES: { caption: string; paths: string[]; color: string }[] = [
  {
    caption: "Sample — a lamp",
    color: COLORS.ink,
    paths: [
      "M70 18 L92 52 L48 52 Z",
      "M70 52 L70 96 M46 96 L94 96",
      "M58 66 L50 78 M82 66 L90 78",
    ],
  },
  {
    caption: "Sample — a camera",
    color: COLORS.pencil,
    paths: [
      "M28 44 L92 44 L92 82 L28 82 Z",
      "M48 44 L56 30 L76 30 L82 44",
      "M60 54 a10 10 0 1 0 0.1 0",
    ],
  },
  {
    caption: "Sample — an idea",
    color: COLORS.ink,
    paths: [
      "M70 14 a24 24 0 1 1 -14 42 L56 74 L84 74 L84 56 A24 24 0 0 0 70 14",
      "M58 84 L82 84 M62 94 L78 94",
    ],
  },
];

function strokePath(stroke: DoodleStroke): string {
  return stroke.points
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"}${(p.x * 140).toFixed(1)} ${(p.y * 110).toFixed(1)}`,
    )
    .join(" ");
}

const EMPTY_SAVED: SavedDoodle[] = [];
let cachedRaw: string | null = null;
let cachedSaved: SavedDoodle[] = EMPTY_SAVED;

/** Read saved doodles from localStorage without a hydration mismatch. */
function savedSnapshot(): SavedDoodle[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedSaved = raw ? (JSON.parse(raw) as SavedDoodle[]) : EMPTY_SAVED;
    }
  } catch {
    cachedSaved = EMPTY_SAVED;
  }
  return cachedSaved;
}

export default function DoodleWall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef<DoodleStroke | null>(null);
  const [strokes, setStrokes] = useState<DoodleStroke[]>([]);
  const [color, setColor] = useState<keyof typeof COLORS>("ink");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const stored = useSyncExternalStore(
    () => () => {},
    savedSnapshot,
    () => EMPTY_SAVED,
  );
  const [savedOverride, setSavedOverride] = useState<SavedDoodle[] | null>(null);
  const saved = savedOverride ?? stored;
  const [status, setStatus] = useState("");

  // Replay every stroke whenever the list changes (draw, undo, clear).
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, PAPER_W, PAPER_H);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const stroke of strokes) {
      ctx.strokeStyle = COLORS[stroke.color];
      ctx.lineWidth = Math.max(2, stroke.width * PAPER_W);
      ctx.beginPath();
      stroke.points.forEach((p, i) => {
        const x = p.x * PAPER_W;
        const y = p.y * PAPER_H;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      if (stroke.points.length === 1) {
        const p = stroke.points[0];
        ctx.lineTo(p.x * PAPER_W + 0.1, p.y * PAPER_H + 0.1);
      }
      ctx.stroke();
    }
  }, [strokes]);

  function pointFrom(event: React.PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
    };
  }

  function startStroke(event: React.PointerEvent<HTMLCanvasElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    const stroke: DoodleStroke = {
      color,
      width: 0.006,
      points: [pointFrom(event)],
    };
    drawingRef.current = stroke;
    setStrokes((prev) => [...prev.slice(-(DOODLE_LIMITS.strokes - 1)), stroke]);
    setStatus("");
  }

  function extendStroke(event: React.PointerEvent<HTMLCanvasElement>) {
    const current = drawingRef.current;
    if (!current || current.points.length >= DOODLE_LIMITS.pointsPerStroke) return;
    const next: DoodleStroke = {
      ...current,
      points: [...current.points, pointFrom(event)],
    };
    drawingRef.current = next;
    setStrokes((prev) => [...prev.slice(0, -1), next]);
  }

  function endStroke() {
    drawingRef.current = null;
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (strokes.length === 0 && note.trim() === "") {
      setStatus("Draw something first — or type a note instead, that counts too.");
      return;
    }
    const entry: SavedDoodle = {
      name: name.trim(),
      note: note.trim(),
      strokes,
      savedAt: new Date().toISOString(),
    };
    const next = [entry, ...saved].slice(0, 12);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSavedOverride(next);
      setStatus(
        "Saved on this device. The public wall opens at launch — when it does, doodles like this go to Sahil for a quick check before they appear.",
      );
    } catch {
      setStatus(
        "This browser would not save it. Your drawing is still on the paper above.",
      );
      return;
    }
    setStrokes([]);
    setNote("");
  }

  return (
    <div className="doodle-wall">
      <div className="doodle-wall-head">
        <h3>Leave a doodle.</h3>
        <p>
          Every project here started as a sketch, so the last word is a sketch too. Draw
          on the paper, or type a note instead. The public wall opens at launch; until
          then your doodle is saved on this device only — nothing is sent anywhere.
        </p>
      </div>

      <form className="doodle-form" onSubmit={submit}>
        <canvas
          ref={canvasRef}
          className="doodle-paper"
          width={PAPER_W}
          height={PAPER_H}
          role="img"
          aria-label="Blank paper. Draw with your mouse or finger, or use the note box below instead."
          onPointerDown={startStroke}
          onPointerMove={extendStroke}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
        />
        <div className="doodle-controls">
          <div className="doodle-pens" role="group" aria-label="Pen colour">
            {(Object.keys(COLORS) as (keyof typeof COLORS)[]).map((key) => (
              <button
                key={key}
                type="button"
                className="doodle-pen"
                aria-pressed={color === key}
                onClick={() => setColor(key)}
              >
                <span
                  className="doodle-pen-dot"
                  style={{ background: COLORS[key] }}
                  aria-hidden="true"
                />
                {key === "ink" ? "Ink pen" : "Red pencil"}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="auto-step-btn"
            disabled={strokes.length === 0}
            onClick={() => setStrokes((prev) => prev.slice(0, -1))}
          >
            Undo stroke
          </button>
          <button
            type="button"
            className="auto-step-btn"
            disabled={strokes.length === 0}
            onClick={() => setStrokes([])}
          >
            Clear paper
          </button>
        </div>

        <div className="doodle-fields">
          <label>
            Your name <span className="doodle-optional">(optional)</span>
            <input
              type="text"
              value={name}
              maxLength={DOODLE_LIMITS.name}
              autoComplete="name"
              onChange={(e) => setName(e.target.value)}
              placeholder="Who drew this?"
            />
          </label>
          <label>
            Or type a note instead of drawing
            <textarea
              value={note}
              maxLength={DOODLE_LIMITS.note}
              rows={3}
              onChange={(e) => setNote(e.target.value)}
              placeholder="A sentence is a doodle too."
            />
          </label>
        </div>

        <div className="doodle-submit-row">
          <button type="submit" className="ts-button">
            Pin it to the wall
          </button>
          <p className="doodle-status" role="status" aria-live="polite">
            {status}
          </p>
        </div>
      </form>

      <div className="doodle-pins" aria-label="Doodles on the wall">
        {saved.map((entry, i) => (
          <figure className="doodle-pin" key={`${entry.savedAt}-${i}`}>
            {entry.strokes.length > 0 ? (
              <svg viewBox="0 0 140 110" role="img" aria-label="Your saved doodle">
                {entry.strokes.map((stroke, j) => (
                  <path
                    key={j}
                    d={strokePath(stroke)}
                    fill="none"
                    stroke={COLORS[stroke.color]}
                    strokeWidth={Math.max(1.6, stroke.width * 140)}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </svg>
            ) : (
              <p className="doodle-pin-note">{entry.note}</p>
            )}
            <figcaption>
              {entry.name ? `${entry.name} — ` : ""}saved on this device
              {entry.strokes.length > 0 && entry.note ? `: “${entry.note}”` : ""}
            </figcaption>
          </figure>
        ))}
        {SAMPLES.map((sample) => (
          <figure className="doodle-pin is-sample" key={sample.caption}>
            <svg viewBox="0 0 140 110" role="img" aria-label={sample.caption}>
              {sample.paths.map((d, j) => (
                <path
                  key={j}
                  d={d}
                  fill="none"
                  stroke={sample.color}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </svg>
            <figcaption>{sample.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

"use client";

import NextImage from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import DoodleOpening, { type IntroPhase } from "@/components/DoodleOpening";

const TOTAL = 121;
const SESSION_KEY = "doodle-opening-seen";
const STATIONS = [
  {
    name: "WEB DESIGN",
    text: "The desk on the left is where websites get built.",
    mark: "websites live here",
  },
  {
    name: "AI VIDEO",
    text: "Centre of the room: the shot is directed before it is generated.",
    mark: "directed, not prompted",
  },
  {
    name: "AUTOMATION",
    text: "On the right, the nodes are the follow-up work, running on its own.",
    mark: "this part runs itself",
  },
] as const;

const frameSrc = (i: number) => `/frames/frame_${String(i + 1).padStart(3, "0")}.webp`;

/**
 * Full-screen chair-POV room. Mouse left-right (or a finger drag, or the
 * slider) turns the head across 121 frames: web design, AI video,
 * automation. The doodle opening plays over it once per session:
 * paper sketch, then the low-poly room, then this room — no cut.
 */
export default function HeroRoom() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const roomRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const targetRef = useRef(60);
  const currentRef = useRef(60);
  const drawOnRef = useRef(false);
  const draggingRef = useRef(false);
  const introTimers = useRef<number[]>([]);
  const [frame, setFrame] = useState(60);
  const [drawOn, setDrawOn] = useState(false);
  const [phase, setPhase] = useState<IntroPhase>("paper");
  const stationIndex =
    frame / (TOTAL - 1) < 0.36 ? 0 : frame / (TOTAL - 1) < 0.68 ? 1 : 2;
  const station = STATIONS[stationIndex];

  const finishIntro = useCallback(() => {
    introTimers.current.forEach((t) => window.clearTimeout(t));
    introTimers.current = [];
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Private mode: the intro simply replays next load.
    }
    setPhase((p) => {
      if (p === "done" || p === "fading") return p;
      introTimers.current.push(window.setTimeout(() => setPhase("done"), 650));
      return "fading";
    });
  }, []);

  // Intro timing: ~1.7s of drawing, low-poly breathes in, then the real
  // room. Returning and reduced-motion visitors go straight to the room
  // (also hidden pre-paint via data-intro in layout, so no flash).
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
    introTimers.current.push(
      window.setTimeout(() => setPhase("lowpoly"), 1750),
      window.setTimeout(() => setPhase("fading"), 2650),
      window.setTimeout(() => setPhase("done"), 3350),
    );
    const onKey = () => finishIntro();
    window.addEventListener("keydown", onKey);
    return () => {
      introTimers.current.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("keydown", onKey);
    };
  }, [finishIntro]);

  useEffect(() => {
    const canvas = roomRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastDrawn = -1;

    const draw = (i: number, force = false) => {
      if (!force && i === lastDrawn) return;
      const im = framesRef.current[i];
      if (!im?.complete || !im.naturalWidth) return;
      lastDrawn = i;
      const s = Math.max(
        canvas.width / im.naturalWidth,
        canvas.height / im.naturalHeight,
      );
      const w = im.naturalWidth * s;
      const h = im.naturalHeight * s;
      // On a tall phone the crop window itself travels with the head turn,
      // so looking left really shows the left of the room.
      const x = (canvas.width - w) * (i / (TOTAL - 1));
      ctx.drawImage(im, x, (canvas.height - h) / 2, w, h);
    };
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * d);
      canvas.height = Math.round(r.height * d);
      draw(Math.round(currentRef.current), true);
    };

    // Centre frame first, then every tenth so the whole turn works early,
    // then the rest to fill in smoothness.
    const order = [
      60,
      ...Array.from({ length: TOTAL }, (_, i) => i).filter((i) => i % 10 === 0),
      ...Array.from({ length: TOTAL }, (_, i) => i),
    ].filter((i, index, all) => all.indexOf(i) === index);
    framesRef.current = Array.from({ length: TOTAL }, () => new Image());
    for (const i of order) {
      const im = framesRef.current[i];
      im.decoding = "async";
      if (i === 60) im.onload = () => draw(60, true);
      im.src = frameSrc(i);
    }

    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    if (!reduced) {
      const loop = () => {
        const diff = targetRef.current - currentRef.current;
        if (Math.abs(diff) > 0.01) {
          currentRef.current += diff * 0.08;
          draw(Math.round(currentRef.current));
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    // Idle sway until the visitor takes over; never with reduced motion.
    let idleTimer = 0;
    let idleRaf = 0;
    let dir = 1;
    const stopIdle = () => {
      cancelAnimationFrame(idleRaf);
      window.clearTimeout(idleTimer);
    };
    if (!reduced) {
      idleTimer = window.setTimeout(() => {
        const step = () => {
          targetRef.current += dir * 0.3;
          if (targetRef.current > TOTAL - 10 || targetRef.current < 10) dir *= -1;
          setFrame(Math.round(targetRef.current));
          idleRaf = requestAnimationFrame(step);
        };
        step();
      }, 6000);
      wrap.addEventListener("pointerdown", stopIdle, { once: true });
      wrap.addEventListener("pointermove", stopIdle, { once: true });
      wrap.addEventListener("keydown", stopIdle, { once: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      stopIdle();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const setTarget = useCallback((value: number) => {
    const clamped = Math.max(0, Math.min(TOTAL - 1, value));
    targetRef.current = clamped;
    setFrame(Math.round(clamped));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentRef.current = clamped;
      const canvas = roomRef.current;
      const ctx = canvas?.getContext("2d");
      const im = framesRef.current[Math.round(clamped)];
      if (canvas && ctx && im?.complete && im.naturalWidth) {
        const s = Math.max(
          canvas.width / im.naturalWidth,
          canvas.height / im.naturalHeight,
        );
        const w = im.naturalWidth * s;
        const h = im.naturalHeight * s;
        ctx.drawImage(
          im,
          (canvas.width - w) * (clamped / (TOTAL - 1)),
          (canvas.height - h) / 2,
          w,
          h,
        );
      }
    }
  }, []);

  // Visitor drawing layer over the room
  useEffect(() => {
    const dc = drawRef.current;
    if (!dc) return;
    const dctx = dc.getContext("2d");
    if (!dctx) return;
    const resize = () => {
      const r = dc.parentElement?.getBoundingClientRect();
      if (!r) return;
      dc.width = r.width;
      dc.height = r.height;
      dctx.lineWidth = 3;
      dctx.lineCap = "round";
      dctx.strokeStyle = "#f5b84c";
    };
    resize();
    window.addEventListener("resize", resize);
    let drawing = false;
    let last: [number, number] | null = null;
    const pos = (e: PointerEvent): [number, number] => {
      const r = dc.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const down = (e: PointerEvent) => {
      drawing = true;
      last = pos(e);
    };
    const move = (e: PointerEvent) => {
      if (!drawing || !last) return;
      const p = pos(e);
      dctx.beginPath();
      dctx.moveTo(last[0], last[1]);
      dctx.lineTo(p[0], p[1]);
      dctx.stroke();
      last = p;
    };
    const up = () => {
      drawing = false;
    };
    dc.addEventListener("pointerdown", down);
    dc.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("resize", resize);
      dc.removeEventListener("pointerdown", down);
      dc.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  const toggleDraw = () => {
    const next = !drawOn;
    setDrawOn(next);
    drawOnRef.current = next;
    if (!next) {
      const dc = drawRef.current;
      dc?.getContext("2d")?.clearRect(0, 0, dc.width, dc.height);
    }
  };

  const revealed = phase === "fading" || phase === "done";

  return (
    <div
      className="work"
      id="hero"
      ref={wrapRef}
      data-revealed={revealed || undefined}
      onPointerDown={(e) => {
        draggingRef.current = true;
        if (e.pointerType === "touch" && !drawOnRef.current) {
          const r = e.currentTarget.getBoundingClientRect();
          setTarget(((e.clientX - r.left) / r.width) * (TOTAL - 1));
        }
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerMove={(e) => {
        if (drawOnRef.current) return;
        if (e.pointerType === "touch" && !draggingRef.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        setTarget(x * (TOTAL - 1));
        // A whisper of parallax on the type, opposite the head turn.
        e.currentTarget.style.setProperty("--px", `${(x - 0.5) * -14}px`);
        e.currentTarget.style.setProperty("--py", `${(y - 0.5) * -8}px`);
      }}
    >
      <NextImage
        className="hero-poster"
        src="/frames/frame_061.webp"
        alt=""
        fill
        priority
        sizes="100vw"
      />
      <canvas
        id="room"
        ref={roomRef}
        role="img"
        aria-label="Sahil's studio at night, seen from his chair. Monitors on the left, a film camera and glowing automation nodes on the right."
      />
      <div className="hero-shade" aria-hidden="true" />
      <canvas
        id="draw"
        ref={drawRef}
        className={drawOn ? "on" : undefined}
        aria-hidden="true"
      />

      {/* Director's marks over the scene */}
      <div className="director-marks" aria-hidden="true">
        {STATIONS.map((s, i) => (
          <p
            key={s.name}
            className={`mark mark-${i}`}
            data-active={stationIndex === i || undefined}
          >
            <span className="hand">{s.mark}</span>
            <svg viewBox="0 0 90 60" fill="none" strokeLinecap="round">
              <path d="M6 6 C 34 2, 62 18, 78 44 M64 42 L79 47 L74 31" />
            </svg>
          </p>
        ))}
      </div>

      <div className="hero-ui">
        <p className="hero-note hand">sit down. look around.</p>
        <h1 className="title">SAHIL</h1>
        <p className="hero-line">I build websites, AI films, and automations.</p>
        <div className="hero-actions">
          <a className="btn btn-amber" href="#work">
            View Work
          </a>
          <a className="btn btn-ghost" href="#contact">
            Start a Project
          </a>
        </div>
      </div>

      <button
        className="drawbtn"
        type="button"
        aria-pressed={drawOn}
        onClick={toggleDraw}
      >
        {drawOn ? "Done drawing" : "Draw on my site"}
      </button>

      <div className="station" aria-live="polite">
        <b>{station.name}</b>
        <span>{station.text}</span>
      </div>

      <div className="look">
        <label htmlFor="look-range">Look around</label>
        <div className="look-track">
          <input
            id="look-range"
            type="range"
            min={0}
            max={120}
            step={1}
            value={frame}
            aria-label="Look around the studio, left to right"
            onChange={(e) => setTarget(Number(e.target.value))}
          />
          <div className="look-stations" aria-hidden="true">
            {STATIONS.map((s, i) => (
              <span key={s.name} data-active={stationIndex === i || undefined}>
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="scroll-cue hand" aria-hidden="true">
        scroll, the room continues ↓
      </p>

      <DoodleOpening phase={phase} onSkip={finishIntro} />
      <noscript>
        <style>{`.doodle-opening{display:none}.hero-ui,.station,.look,.drawbtn{opacity:1!important;visibility:visible!important;transform:none!important}`}</style>
      </noscript>
    </div>
  );
}

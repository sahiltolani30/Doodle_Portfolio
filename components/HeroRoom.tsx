"use client";

import NextImage from "next/image";
import { useEffect, useRef, useState } from "react";
import DoodleOpening from "@/components/DoodleOpening";

const TOTAL = 121;
const STATIONS = [
  { name: "Web design", text: "The desk on the left is where websites get built." },
  {
    name: "AI film",
    text: "Centre of the room: the shot is directed before it is generated.",
  },
  {
    name: "Automation",
    text: "On the right, the nodes are the follow-up work, running on its own.",
  },
] as const;

const frameSrc = (i: number) => `/frames/frame_${String(i + 1).padStart(3, "0")}.webp`;

export default function HeroRoom() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const roomRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const targetRef = useRef(60);
  const currentRef = useRef(60);
  const drawOnRef = useRef(false);
  const [frame, setFrame] = useState(60);
  const [drawOn, setDrawOn] = useState(false);
  const station =
    STATIONS[frame / (TOTAL - 1) < 0.36 ? 0 : frame / (TOTAL - 1) < 0.68 ? 1 : 2];

  useEffect(() => {
    const canvas = roomRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = (i: number) => {
      const im = framesRef.current[i];
      if (!im?.complete || !im.naturalWidth) return;
      const s = Math.max(
        canvas.width / im.naturalWidth,
        canvas.height / im.naturalHeight,
      );
      const w = im.naturalWidth * s;
      const h = im.naturalHeight * s;
      ctx.drawImage(im, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    };
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * d);
      canvas.height = Math.round(r.height * d);
      draw(Math.round(currentRef.current));
    };

    // Centre frame first (poster), then the rest progressively.
    const order = [
      60,
      ...Array.from({ length: TOTAL }, (_, i) => i).filter((i) => i !== 60),
    ];
    framesRef.current = Array.from({ length: TOTAL }, () => new Image());
    for (const i of order) {
      const im = framesRef.current[i];
      im.decoding = "async";
      if (i === 60) im.onload = () => draw(60);
      im.src = frameSrc(i);
    }

    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    if (!reduced) {
      const loop = () => {
        currentRef.current += (targetRef.current - currentRef.current) * 0.08;
        draw(Math.round(currentRef.current));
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
      }, 4000);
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

  const setTarget = (value: number) => {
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
        ctx.drawImage(
          im,
          (canvas.width - im.naturalWidth * s) / 2,
          (canvas.height - im.naturalHeight * s) / 2,
          im.naturalWidth * s,
          im.naturalHeight * s,
        );
      }
    }
  };

  // Visitor drawing layer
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
      dctx.strokeStyle = "#ffe2ae";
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

  return (
    <div
      className="work"
      id="hero"
      ref={wrapRef}
      onPointerMove={(e) => {
        if (drawOnRef.current || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        setTarget(((e.clientX - r.left) / r.width) * (TOTAL - 1));
      }}
    >
      <NextImage
        className="hero-poster"
        src="/frames/frame_061.webp"
        alt=""
        fill
        priority
        sizes="(max-width: 760px) 100vw, 63vw"
      />
      <canvas
        id="room"
        ref={roomRef}
        role="img"
        aria-label="Sahil's studio at night, seen from his chair. Monitors on the left, a film camera and glowing automation nodes on the right."
      />
      <canvas
        id="draw"
        ref={drawRef}
        className={drawOn ? "on" : undefined}
        aria-hidden="true"
      />
      <p className="doodle-note hand">sit down, look around</p>
      <button
        className="drawbtn"
        type="button"
        aria-pressed={drawOn}
        onClick={toggleDraw}
      >
        {drawOn ? "Done drawing" : "Draw on this page"}
      </button>
      <div className="station" aria-live="polite">
        <b>{station.name}</b>
        <span>{station.text}</span>
      </div>
      <DoodleOpening />
      <div className="look">
        <label htmlFor="look-range">Look around</label>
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
      </div>
    </div>
  );
}

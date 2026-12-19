"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Entry = {
  title: string;
  kind: string;
  note: string;
  frame: string;
  href: string;
  sample?: boolean;
};

const ENTRIES: Entry[] = [
  {
    title: "Drawn to Life",
    kind: "Website and AI film",
    note: "This portfolio. A doodle became a room you can look around. Read the code.",
    frame: "061",
    href: "https://github.com/sahiltolani30/Doodle_Portfolio",
  },
  {
    title: "A website that starts as a sketch",
    kind: "Website",
    note: "Sample entry. Your project takes this place, with its own picture.",
    frame: "001",
    href: "#contact",
    sample: true,
  },
  {
    title: "A short film, directed before it is generated",
    kind: "AI film",
    note: "Sample entry. Your film takes this place, with its own still.",
    frame: "121",
    href: "#contact",
    sample: true,
  },
  {
    title: "Follow-up that answers while you sleep",
    kind: "Automation",
    note: "Sample entry. Your system takes this place, with its own picture.",
    frame: "091",
    href: "#contact",
    sample: true,
  },
];

export default function WorkIndex() {
  const [active, setActive] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);
  const finePointer = useRef(false);
  const reducedMotion = useRef(false);

  useEffect(() => {
    finePointer.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => cancelAnimationFrame(raf.current);
  }, []);

  function place(x: number, y: number, immediate = false) {
    const preview = previewRef.current;
    if (!preview) return;
    target.current = { x, y };
    if (immediate || reducedMotion.current) {
      current.current = { x, y };
      preview.style.transform = `translate(${x}px, ${y}px) translate(-50%, -54%)`;
      return;
    }
    cancelAnimationFrame(raf.current);
    const step = () => {
      current.current.x += (target.current.x - current.current.x) * 0.14;
      current.current.y += (target.current.y - current.current.y) * 0.14;
      const tilt = Math.max(
        -5,
        Math.min(5, (target.current.x - current.current.x) * 0.04),
      );
      preview.style.transform = `translate(${current.current.x}px, ${current.current.y}px) translate(-50%, -54%) rotate(${tilt}deg)`;
      if (
        Math.abs(target.current.x - current.current.x) > 0.5 ||
        Math.abs(target.current.y - current.current.y) > 0.5
      ) {
        raf.current = requestAnimationFrame(step);
      }
    };
    raf.current = requestAnimationFrame(step);
  }

  function onPointerMove(event: React.PointerEvent) {
    if (!finePointer.current || reducedMotion.current) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    place(event.clientX - rect.left, event.clientY - rect.top);
  }

  function onFocus(index: number, event: React.FocusEvent<HTMLAnchorElement>) {
    setActive(index);
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const row = event.currentTarget.getBoundingClientRect();
    place(
      Math.min(rect.width * 0.72, rect.width - 220),
      row.top - rect.top + row.height / 2,
      true,
    );
  }

  return (
    <div
      className="work-index"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="work-list">
        {ENTRIES.map((entry, index) => (
          <li key={entry.title} data-active={active === index || undefined}>
            <a
              href={entry.href}
              onPointerEnter={(event) => {
                setActive(index);
                const rect = sectionRef.current?.getBoundingClientRect();
                if (rect && finePointer.current) {
                  place(
                    event.clientX - rect.left,
                    event.clientY - rect.top,
                    active === null,
                  );
                }
              }}
              onFocus={(event) => onFocus(index, event)}
              onBlur={() => setActive(null)}
              aria-label={
                entry.sample
                  ? `${entry.title}. Sample entry, not a real project yet. Go to contact.`
                  : `${entry.title}. ${entry.note}`
              }
            >
              <span className="work-thumb">
                <Image
                  src={`/frames/frame_${entry.frame}.webp`}
                  width={800}
                  height={450}
                  sizes="(max-width: 760px) 100vw, 1px"
                  alt=""
                />
              </span>
              <span className="work-title">{entry.title}</span>
              <span className="work-meta">
                <span>{entry.kind}</span>
                {entry.sample ? <span className="work-sample">Sample</span> : null}
              </span>
              <span className="work-note">{entry.note}</span>
            </a>
          </li>
        ))}
      </ul>
      <div
        className="work-preview"
        ref={previewRef}
        data-visible={active !== null || undefined}
        aria-hidden="true"
      >
        {ENTRIES.map((entry, index) => (
          <Image
            key={entry.title}
            src={`/frames/frame_${entry.frame}.webp`}
            width={800}
            height={450}
            sizes="26rem"
            alt=""
            data-active={active === index || undefined}
          />
        ))}
      </div>
    </div>
  );
}

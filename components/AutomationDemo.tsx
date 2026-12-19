"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const STEPS = [
  {
    title: "A visitor writes in",
    body: "Someone fills the form on your page, or taps the WhatsApp button. That message is the start — nothing sits unread in an inbox.",
    note: "9:41 pm, you're asleep",
  },
  {
    title: "They get a reply at once",
    body: "The system answers in seconds, in your words: thanks, what happens next, and one useful question back.",
    note: "no waiting till morning",
  },
  {
    title: "Follow-up, without chasing",
    body: "If they go quiet, a polite WhatsApp or email reminder goes out on its own. You only step in when they reply.",
    note: "the system remembers",
  },
  {
    title: "A call lands in your diary",
    body: "They pick a time from your calendar. You get the booking, the notes from the chat, and a reminder before it starts.",
    note: "you just show up",
  },
] as const;

export default function AutomationDemo() {
  const [lit, setLit] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  const stop = useCallback(() => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setPlaying(false);
  }, []);

  const play = useCallback(() => {
    if (reduced) {
      setLit(STEPS.length);
      return;
    }
    stop();
    setLit((current) => (current >= STEPS.length ? 1 : Math.max(current, 1)));
    setPlaying(true);
    timerRef.current = window.setInterval(() => {
      setLit((current) => {
        if (current >= STEPS.length) {
          stop();
          return current;
        }
        return current + 1;
      });
    }, 1500);
  }, [reduced, stop]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(query.matches);
      if (query.matches) {
        stop();
        setLit(STEPS.length);
      }
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, [stop]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || reduced) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !startedRef.current) {
          startedRef.current = true;
          play();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [play, reduced]);

  useEffect(() => stop, [stop]);

  const stepBy = (delta: number) => {
    stop();
    startedRef.current = true;
    setLit((current) => Math.min(STEPS.length, Math.max(0, current + delta)));
  };

  const done = lit >= STEPS.length;

  return (
    <div
      className="auto-demo"
      ref={rootRef}
      role="group"
      aria-label="Automation demo. Use the buttons, or the left and right arrow keys, to step through it."
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepBy(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepBy(-1);
        }
      }}
    >
      <ol className="auto-flow">
        {STEPS.map((step, index) => {
          const isLit = index < lit;
          const isCurrent = index === lit - 1;
          return (
            <li
              key={step.title}
              className="auto-step"
              data-lit={isLit || undefined}
              data-current={isCurrent || undefined}
              aria-current={isCurrent ? "step" : undefined}
            >
              <span className="auto-note hand" aria-hidden="true">
                {step.note}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              {index < STEPS.length - 1 && (
                <svg className="auto-link" viewBox="0 0 60 24" aria-hidden="true">
                  <path
                    d="M2 14 C 18 6, 38 20, 52 12 M44 5 L53 12 L45 19"
                    fill="none"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </li>
          );
        })}
      </ol>

      <div className="auto-controls">
        <button type="button" className="ts-button" onClick={playing ? stop : play}>
          {playing ? "Pause" : done ? "Play it again" : "Play the demo"}
        </button>
        <button
          type="button"
          className="auto-step-btn"
          onClick={() => stepBy(-1)}
          disabled={lit === 0}
        >
          Back
        </button>
        <button
          type="button"
          className="auto-step-btn"
          onClick={() => stepBy(1)}
          disabled={done}
        >
          Next step
        </button>
        <span className="auto-count" aria-hidden="true">
          {lit} of {STEPS.length}
        </span>
      </div>

      <p className="auto-result" aria-live="polite">
        {done
          ? "That is the whole job: every enquiry answered, followed up, and booked — while you do the work only you can do. This is a demo of how the system would run, drawn on this page; your version gets built around your tools."
          : lit === 0
            ? "Press play, or step through it yourself."
            : `Step ${lit} of ${STEPS.length}: ${STEPS[lit - 1].title}.`}
      </p>
    </div>
  );
}

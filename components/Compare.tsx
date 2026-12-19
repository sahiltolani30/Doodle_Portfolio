"use client";

import Image from "next/image";
import { useState } from "react";

export default function Compare() {
  const [value, setValue] = useState(50);
  return (
    <div className="compare-wrap">
      <div className="compare">
        <Image
          src="/frames/frame_061.webp"
          width={1600}
          height={900}
          sizes="(max-width: 760px) 100vw, 50vw"
          alt="Finished studio frame compared with its pencil sketch."
        />
        <div
          className="sketch"
          aria-hidden="true"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        >
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            stroke="#17242a"
            strokeWidth={5}
            strokeLinecap="round"
          >
            <path d="M120 140 L1480 110 L1500 760 L100 790 Z" />
            <path d="M260 300 h360 v230 h-360 Z M640 310 h330 v220 h-330 Z" />
            <path d="M300 350 h120 M300 400 h200 M680 360 h160 M680 420 h110" />
            <path d="M180 640 h1240 M240 640 v130 M1360 640 v130" />
            <path d="M620 640 v-90 h240 v90 M660 550 v-60 h160 v60" />
            <path d="M1080 430 l190 -40 30 150 -190 30 Z M1170 540 l-60 220 M1240 545 l70 215" />
            <circle cx={1330} cy={330} r={26} />
            <circle cx={1430} cy={270} r={20} />
            <circle cx={1400} cy={410} r={22} />
            <path d="M1330 330 L1430 270 L1400 410 L1330 330" />
            <path d="M330 180 h300 v210 h-300 Z M360 220 h240 M360 260 h240 M360 300 h240" />
            <path d="M1010 560 q60 -120 130 -60" stroke="#ed4d22" />
            <text
              x={1020}
              y={500}
              fontFamily="var(--font-hand), cursive"
              fontSize={54}
              fill="#ed4d22"
              stroke="none"
            >
              lamp here
            </text>
          </svg>
        </div>
      </div>
      <div className="compare-label">
        <span>Sketch</span>
        <span>Finished frame</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label="Compare the sketch with the finished frame"
        onChange={(e) => setValue(Number(e.target.value))}
      />
    </div>
  );
}

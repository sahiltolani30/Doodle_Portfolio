"use client";

import Image from "next/image";
import { useState } from "react";

const STILLS = [
  { frame: "001", alt: "Still: looking left at the monitors and window." },
  { frame: "031", alt: "Still: monitors and desk lamp." },
  { frame: "061", alt: "Still: centre of the studio." },
  { frame: "091", alt: "Still: film camera entering the frame." },
  { frame: "121", alt: "Still: looking right at the camera and automation nodes." },
] as const;

export default function Stills() {
  const [selected, setSelected] = useState<(typeof STILLS)[number]>(STILLS[1]);
  return (
    <div className="strip">
      <Image
        className="strip-main"
        src={`/frames/frame_${selected.frame}.webp`}
        width={1600}
        height={900}
        sizes="(max-width: 760px) 100vw, 66vw"
        alt={selected.alt}
      />
      <div
        className="strip-row"
        role="group"
        aria-label="Choose a still from the sequence"
      >
        {STILLS.map((still) => (
          <button
            key={still.frame}
            type="button"
            aria-pressed={selected.frame === still.frame}
            onClick={() => setSelected(still)}
          >
            <Image
              src={`/frames/frame_${still.frame}.webp`}
              width={320}
              height={180}
              sizes="(max-width: 760px) 20vw, 13vw"
              alt={still.alt}
            />
          </button>
        ))}
      </div>
      <p className="caption">
        Five stills from one five-second shot. Every frame had to work as a finished
        picture, because a visitor can stop anywhere.
      </p>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Poster = {
  title: string;
  frame: string;
  position: string;
  note: string;
  sample?: boolean;
};

/**
 * AI films as posters on the studio wall. One is real — the room shot
 * this page is built from. The rest are labelled sample posters: the
 * frame and the space are real, the film that belongs there is not
 * invented. Clicking opens the still large, with that said plainly.
 */
const POSTERS: Poster[] = [
  {
    title: "Drawn to Life",
    frame: "061",
    position: "50% 50%",
    note: "The room shot. A doodle became a low-poly rehearsal, then this frame — the camera move you scrubbed at the top of the page.",
  },
  {
    title: "Your film, first poster",
    frame: "001",
    position: "30% 50%",
    note: "Sample poster. Your AI film takes this place, with its own still and a reel to play.",
    sample: true,
  },
  {
    title: "Your film, second poster",
    frame: "091",
    position: "72% 50%",
    note: "Sample poster. Directed before it is generated: shot first, prompt second.",
    sample: true,
  },
  {
    title: "Your film, third poster",
    frame: "121",
    position: "80% 50%",
    note: "Sample poster. The wall is ready; the films are Sahil's to add.",
    sample: true,
  },
];

export default function FilmPosters() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Poster>(POSTERS[0]);

  const open = (poster: Poster) => {
    setSelected(poster);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div className="poster-wall">
        {POSTERS.map((poster, i) => (
          <button
            key={poster.title}
            type="button"
            className={`poster poster-${i}`}
            onClick={() => open(poster)}
            aria-label={`Open poster: ${poster.title}${poster.sample ? " (sample)" : ""}`}
          >
            <Image
              src={`/frames/frame_${poster.frame}.webp`}
              width={800}
              height={1200}
              sizes="(max-width: 760px) 62vw, 22vw"
              alt=""
              style={{ objectPosition: poster.position }}
            />
            <span className="poster-shade" aria-hidden="true" />
            {poster.sample ? (
              <span className="poster-sample hand" aria-hidden="true">
                sample
              </span>
            ) : null}
            <span className="poster-title">{poster.title}</span>
            <span className="poster-play" aria-hidden="true">
              {poster.sample ? "poster space" : "open the still"}
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="poster-dialog"
        aria-label={selected.title}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <Image
          src={`/frames/frame_${selected.frame}.webp`}
          width={1600}
          height={900}
          sizes="(max-width: 760px) 94vw, 78vw"
          alt={`Still from ${selected.title}.`}
        />
        <div className="poster-dialog-body">
          <h3>{selected.title}</h3>
          <p>{selected.note}</p>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => dialogRef.current?.close()}
          >
            Back to the wall
          </button>
        </div>
      </dialog>
    </>
  );
}

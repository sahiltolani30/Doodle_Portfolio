# Sahil Portfolio — Drawn to Life

Cinematic portfolio for Sahil: web design, AI video, automations.
Opening shot, full screen, no cut: a pencil doodle of the studio draws
itself on cream paper, becomes the Blender low-poly room, then dissolves
into the cinematic night room. Mouse left-right turns the head across
WEB DESIGN / AI VIDEO / AUTOMATION stations, with director's-mark doodles
over the scene and a draw-on-the-hero layer. Below: dark full-bleed
scenes — work index, AI film posters, automation demo, how-I-work
triptych (doodle → Blender → final), about, contact + doodle wall.

## Run locally

Node 20.9+ (see .nvmrc). Then:

```sh
npm install
npm run dev
```

Open http://localhost:3000

Production: `npm run build && npm run start`.
Deploy: import the repo on Vercel (framework preset: Next.js, no extra
config needed) or any Node host running the two commands above.

## Stack

Next.js (App Router) + TypeScript strict. Server components by default;
client components only where the page moves: hero scrub/intro, work
preview, film posters, automation demo, comparison slider, doodle wall,
scroll reveals. Modern CSS with custom properties (no Tailwind: the
layout is bespoke, utility classes would fight it). Fonts via next/font,
images via next/image, hero frames in public/frames for canvas scrubbing
with immutable cache headers, Blender stills in public/studio.

## Workflow (Muse + Agy + Sahil)

- `main` is the clean, working version. Nobody pushes directly to `main`.
- Muse works on `muse/<topic>` branches, Agy on `agy/<topic>` branches,
  always starting from latest `main`.
- Push the branch, open a Pull Request, review/test, merge into `main`,
  delete the branch.
- One owner per file at a time when possible, so merges stay conflict-free.
- Sahil does not run Git: Muse pushes branches, Agy tests locally on the
  Mac and handles merging into `main`.

## Status

- 2026-12-19: Hero v1 built from QC-passed 121-frame AI video
  (1920x1080, 24fps, 5.04s), frames in public/frames (WebP).
- 2026-12-19: Complete rebuild with Taste Skill 2.6 (feature layout)
  on muse/taste-rebuild: eight sections, sketch-to-room comparison,
  film stills strip, accessible look-around slider, draw layer.
  Contact links to GitHub only until real email/WhatsApp are added.
- 2026-12-19: Migrated to Next.js on muse/nextjs-rebuild, preserving the
  Taste rebuild design, copy and interactions.
- 2026-12-19: Doodle opening on muse/final: on first load a
  pencil sketch of the studio draws itself on paper (~2s, skippable,
  once per session, off with reduced motion), then fades into the hero
  frame. To preview again, clear sessionStorage or open a new tab
  session / private window.
- 2026-12-19: Work index and automation demo on muse/final.
- 2026-12-19: Leave-a-doodle wall at contact on muse/final: draw on
  paper (undo/clear, two pens) or type a note instead; submissions save
  in the visitor's browser only and the page says so, because no backend
  is wired yet. app/api/doodle/route.ts validates the same payload and
  returns accepted-for-moderation with persisted:false — ready to connect
  to storage + notification automation at launch, at which point the form
  gains a POST and the message changes.
- 2026-12-19: Cinematic redesign on muse/final, replacing the cream
  editorial layout Sahil rejected as dated. Full-screen opening
  (paper doodle → low-poly room → night room, skippable, once per
  session, off with reduced motion), huge SAHIL over the room with
  View Work / Start a Project, station labels + director's marks,
  marquee, then dark scenes: My Work, AI Films posters with lightbox,
  Automation demo (lead → WhatsApp reply → sheet → booked call),
  How I Work triptych + sketch slider, About with honest photo
  placeholder, "Your project is the next scene." contact + doodle wall.
  Samples stay labelled; no invented clients, contact details or reels.

# Sahil Portfolio — Drawn to Life

Cinematic portfolio for Sahil: web design, AI video, automations.
Hero: chair-POV AI room; mouse left-right turns the head across
web / AI-film / automation stations. Doodle notes + visitor draw mode.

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
client components only for the hero scrub, draw layer, comparison slider
and stills strip. Modern CSS with custom properties (no Tailwind: the
Taste Skill layout is bespoke grid work, utility classes would fight it).
Fonts via next/font, images via next/image, hero frames in public/frames
for canvas scrubbing with immutable cache headers.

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

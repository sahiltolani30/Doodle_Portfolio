# Sahil Portfolio — Drawn to Life

Cinematic portfolio for Sahil: web design, AI video, automations.
Hero: chair-POV AI room; mouse left-right turns the head across
web / AI-film / automation stations. Doodle notes + visitor draw mode.

## Run locally
Any static server, e.g. `python3 -m http.server 8000`
then open http://localhost:8000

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
  (1920x1080, 24fps, 5.04s), frames in assets/frames (WebP).
- 2026-12-19: Complete rebuild with Taste Skill 2.6 (feature layout)
  on muse/taste-rebuild: eight sections, sketch-to-room comparison,
  film stills strip, accessible look-around slider, draw layer.
  Contact links to GitHub only until real email/WhatsApp are added.

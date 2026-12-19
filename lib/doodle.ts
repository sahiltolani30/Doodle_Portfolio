/**
 * Shared shape for a visitor doodle.
 *
 * Coordinates are normalised to 0..1 so a drawing made on any screen size
 * can be replayed on the wall, stored, or sent to the moderation API
 * (app/api/doodle/route.ts) without depending on canvas pixels.
 */
export type DoodlePoint = { x: number; y: number };

export type DoodleStroke = {
  color: "ink" | "pencil";
  /** Stroke width as a fraction of the paper width. */
  width: number;
  points: DoodlePoint[];
};

export type DoodleSubmission = {
  name: string;
  note: string;
  strokes: DoodleStroke[];
};

export const DOODLE_LIMITS = {
  name: 40,
  note: 280,
  strokes: 200,
  pointsPerStroke: 2000,
} as const;

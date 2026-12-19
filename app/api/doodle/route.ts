import { NextResponse } from "next/server";
import { DOODLE_LIMITS, type DoodleSubmission } from "@/lib/doodle";

/**
 * Leave-a-doodle moderation endpoint — stub, ready to wire up.
 *
 * Today this only validates the payload. It deliberately does NOT persist
 * anything, and says so in the response (`persisted: false`), so no caller
 * can mistake a discarded doodle for a received one. The page therefore
 * keeps submissions on the visitor's device for now and tells them so.
 *
 * When Sahil's automation is ready, replace the return below with the real
 * hand-off (store + notify + hold for moderation) and flip `persisted`.
 * The request/response contract is already the one the wall will use.
 */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function validate(payload: unknown): DoodleSubmission | string {
  if (!isRecord(payload)) return "Send a JSON object.";

  const name = payload.name ?? "";
  const note = payload.note ?? "";
  const strokes = payload.strokes ?? [];

  if (typeof name !== "string" || name.length > DOODLE_LIMITS.name) {
    return `Name must be text of at most ${DOODLE_LIMITS.name} characters.`;
  }
  if (typeof note !== "string" || note.length > DOODLE_LIMITS.note) {
    return `Note must be text of at most ${DOODLE_LIMITS.note} characters.`;
  }
  if (!Array.isArray(strokes) || strokes.length > DOODLE_LIMITS.strokes) {
    return `Strokes must be a list of at most ${DOODLE_LIMITS.strokes}.`;
  }

  for (const stroke of strokes) {
    if (!isRecord(stroke)) return "Each stroke must be an object.";
    if (stroke.color !== "ink" && stroke.color !== "pencil") {
      return 'Stroke colour must be "ink" or "pencil".';
    }
    if (
      typeof stroke.width !== "number" ||
      !Number.isFinite(stroke.width) ||
      stroke.width <= 0 ||
      stroke.width > 0.05
    ) {
      return "Stroke width must be a small positive number.";
    }
    if (
      !Array.isArray(stroke.points) ||
      stroke.points.length === 0 ||
      stroke.points.length > DOODLE_LIMITS.pointsPerStroke
    ) {
      return `Each stroke needs 1 to ${DOODLE_LIMITS.pointsPerStroke} points.`;
    }
    for (const point of stroke.points) {
      if (
        !isRecord(point) ||
        typeof point.x !== "number" ||
        typeof point.y !== "number" ||
        !Number.isFinite(point.x) ||
        !Number.isFinite(point.y) ||
        point.x < 0 ||
        point.x > 1 ||
        point.y < 0 ||
        point.y > 1
      ) {
        return "Points must be {x, y} numbers between 0 and 1.";
      }
    }
  }

  if (strokes.length === 0 && note.trim() === "") {
    return "Draw something, or write a note instead.";
  }

  return {
    name: name.trim(),
    note: note.trim(),
    strokes: strokes as DoodleSubmission["strokes"],
  };
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Send valid JSON." }, { status: 400 });
  }

  const result = validate(payload);
  if (typeof result === "string") {
    return NextResponse.json({ error: result }, { status: 400 });
  }

  // TODO(automation): store the doodle, notify Sahil, hold for moderation.
  return NextResponse.json(
    {
      status: "accepted-for-moderation",
      persisted: false,
      message:
        "Payload is valid, but the wall is not wired to storage yet — nothing was saved on the server.",
    },
    { status: 202 },
  );
}

import type { Point } from "./types";
import { outlineCircle, ringPoints, shapeCenter } from "./circle";

export const MIN_ARC = 7;
export const MAX_ARC = 256;

export type ArcAngles = [start: number, span: number];

export const ARC_SPANS = [45, 90, 135, 180, 270] as const;

/**
 * Arc: a portion of an outline circle between start angle and start + span.
 * Angles are degrees, 0° at the +x axis, counter-clockwise. Endpoint cells
 * that straddle the boundary are included with a half-cell tolerance so the
 * arc stays connected.
 */
export function arcPoints(d: number, start: number, span: number, thickness = 1): Point[] {
  const clampedSpan = Math.max(0, Math.min(360, span));
  if (clampedSpan === 0) return [];
  const base = thickness > 1 ? ringPoints(d, thickness) : outlineCircle(d);
  if (clampedSpan === 360) return base;
  const c = shapeCenter(d);
  const norm = (deg: number) => ((deg % 360) + 360) % 360;
  const a0 = (norm(start) * Math.PI) / 180;
  const a1 = (norm(start + clampedSpan) * Math.PI) / 180;
  const tol = 0.5 / Math.max(1, d / 2);

  const inRange = (angle: number) => {
    if (a1 > a0) return angle >= a0 - tol && angle <= a1 + tol;
    return angle >= a0 - tol || angle <= a1 + tol;
  };

  return base.filter(({ x, y }) => {
    const angle = Math.atan2(y - c, x - c);
    return inRange(angle < 0 ? angle + Math.PI * 2 : angle);
  });
}

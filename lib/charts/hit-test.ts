import { BASE_STROKE_WIDTH, CENTER, GAP, RADIUS } from "./constants";

export const isOnRing = (args: {
  x: number;
  y: number;
  center: number;
  radius: number;
  strokeWidth: number;
}) => {
  "worklet";
  const { x, y, center, radius, strokeWidth } = args;
  const touchPadding = 15;

  // The stroke is centered half a stroke inside the radius (see createArcPath)
  const ringRadius = radius - strokeWidth / 2;
  const distance = Math.hypot(x - center, y - center);

  return (
    distance >= ringRadius - strokeWidth / 2 - touchPadding &&
    distance <= ringRadius + strokeWidth / 2 + touchPadding
  );
};

const normalizeAngle = (angle: number) => {
  "worklet";
  return ((angle % 360) + 360) % 360; // 0 to 360
};

export const findSliceAt = (args: {
  x: number;
  y: number;
  slices: { startAngle: number; fullSweepAngle: number }[];
}) => {
  "worklet";
  const { x, y, slices } = args;

  if (
    !isOnRing({ x, y, center: CENTER, radius: RADIUS, strokeWidth: BASE_STROKE_WIDTH })
  ) {
    return null;
  }

  const touchAngle = (Math.atan2(y - CENTER, x - CENTER) * 180) / Math.PI;

  for (let i = 0; i < slices.length; i++) {
    const { startAngle, fullSweepAngle } = slices[i];
    const offset = normalizeAngle(touchAngle - startAngle);
    if (offset <= fullSweepAngle - GAP) return i;
  }

  return null; // The touch landed in a gap between two slices
};

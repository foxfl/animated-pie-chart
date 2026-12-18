import { Skia } from "react-native-skia";

export const createArcPath = (args: {
  startAngle: number;
  sweepAngle: number;
  radius: number;
  center: number;
  strokeWidth: number;
}) => {
  "worklet";
  const { startAngle, sweepAngle, radius, center, strokeWidth } = args;

  // Inset the oval by half the stroke, so the stroke stays inside the radius
  const oval = {
    x: center - radius + strokeWidth / 2,
    y: center - radius + strokeWidth / 2,
    width: radius * 2 - strokeWidth,
    height: radius * 2 - strokeWidth,
  };

  return Skia.PathBuilder.Make()
    .addArc(oval, startAngle, sweepAngle)
    .detach();
};

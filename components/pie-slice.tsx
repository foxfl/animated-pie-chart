import { Path } from "react-native-skia";
import {
  useDerivedValue,
  withSpring,
  type SharedValue,
} from "react-native-reanimated";

import { SPRING_CONFIG } from "@/lib/charts/animation";
import { BASE_STROKE_WIDTH, CENTER, GAP, RADIUS } from "@/lib/charts/constants";
import { createArcPath } from "@/lib/charts/draw";

export interface PieChartDataEntry {
  value: number;
  color: string;
  label: string;
}

interface PieSliceProps {
  item: PieChartDataEntry;
  index: number;
  startAngle: number;
  fullSweepAngle: number;
  progress: SharedValue<number>;
  selectedSlice: SharedValue<number | null>;
}

export function PieSlice({
  item,
  index,
  startAngle,
  fullSweepAngle,
  progress,
  selectedSlice,
}: PieSliceProps) {
  const path = useDerivedValue(() =>
    createArcPath({
      startAngle,
      // Leave a gap, so the round caps of two slices don't touch
      sweepAngle: Math.max(0, (fullSweepAngle - GAP) * progress.value),
      radius: RADIUS,
      center: CENTER,
      strokeWidth: BASE_STROKE_WIDTH,
    })
  );

  // Wider for the selected slice, thinner for all others,
  // and back to normal when nothing is selected
  const strokeWidth = useDerivedValue(() => {
    const selected = selectedSlice.value;
    const target =
      selected === null
        ? BASE_STROKE_WIDTH
        : selected === index
          ? BASE_STROKE_WIDTH * 1.5
          : BASE_STROKE_WIDTH * 0.8;

    return withSpring(target, SPRING_CONFIG);
  });

  return (
    <Path
      path={path}
      color={item.color}
      style="stroke"
      strokeWidth={strokeWidth}
      strokeCap="round"
    />
  );
}

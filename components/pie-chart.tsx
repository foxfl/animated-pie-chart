import { useEffect, useMemo } from "react";
import { View } from "react-native";
import { GestureDetector, useTapGesture } from "react-native-gesture-handler";
import { useSharedValue, withTiming } from "react-native-reanimated";
import { Canvas } from "react-native-skia";
import { scheduleOnRN } from "react-native-worklets";

import { ADJUSTED_SIZE } from "@/lib/charts/constants";
import { findSliceAt } from "@/lib/charts/hit-test";
import { PieSlice, type PieChartDataEntry } from "./pie-slice";

interface PieChartProps {
  data: PieChartDataEntry[];
  onSlicePress: (index: number) => void;
}

export function PieChart({ data, onSlicePress }: PieChartProps) {
  const progress = useSharedValue(0);
  const selectedSlice = useSharedValue<number | null>(null);

  const totalValue = useMemo(
    () => data.reduce((sum, item) => sum + item.value, 0),
    [data]
  );

  const slices = useMemo(() => {
    let currentAngle = -90; // Start at the top

    return data.map((item) => {
      const fullSweepAngle = (item.value / totalValue) * 360;
      const startAngle = currentAngle;
      currentAngle += fullSweepAngle;

      return { item, startAngle, fullSweepAngle };
    });
  }, [data, totalValue]);

  // Restart the entry animation whenever the data changes,
  // and clear the selection, since the old index may not exist anymore
  useEffect(() => {
    selectedSlice.value = null;
    progress.value = 0;
    progress.value = withTiming(1, { duration: 800 });
  }, [data]);

  // Tapping a slice selects it, tapping it again deselects it
  const tap = useTapGesture({
    onActivate: (event) => {
      const index = findSliceAt({ x: event.x, y: event.y, slices });
      if (index === null) return;

      selectedSlice.value = selectedSlice.value === index ? null : index;
      scheduleOnRN(onSlicePress, index);
    },
  });

  return (
    <View style={{ height: 300, justifyContent: "center", alignItems: "center" }}>
      <GestureDetector gesture={tap}>
        <Canvas style={{ width: ADJUSTED_SIZE, height: ADJUSTED_SIZE }}>
          {slices.map((slice, index) => (
            <PieSlice
              key={slice.item.label}
              {...slice}
              index={index}
              progress={progress}
              selectedSlice={selectedSlice}
            />
          ))}
        </Canvas>
      </GestureDetector>
    </View>
  );
}

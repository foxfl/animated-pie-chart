# Animated Pie Chart

An animated, clickable pie (donut) chart for React Native, built with React Native Skia, Reanimated and Gesture Handler.

This is the demo app for the tutorial [React Native Skia Charts: An Animated, Clickable Pie Chart](https://flofuchs.com/blog/creating-an-animated-and-clickable-pie-chart-with-react-native-skia). The code here matches the code in the post.

- Each slice animates from its start angle to its end angle when the data changes.
- Tapping a slice makes it wider and the other slices thinner. Tapping it again resets all slices.
- An `onSlicePress` callback reports which slice was tapped.

## Versions

| Package | Version |
| --- | --- |
| Expo SDK | 58 |
| React Native | 0.88 |
| React | 19.3 |
| `react-native-skia` | 3.14 |
| `react-native-reanimated` | 4.7 |
| `react-native-worklets` | 0.13 |
| `react-native-gesture-handler` | 3.3 |

React Native Skia 3 is published as `react-native-skia`; the old `@shopify/react-native-skia` package stops at 2.14. If you're on Skia 1.x, Reanimated 3 and Gesture Handler 2, the post's section "Coming from the first version of this post" lists what changes.

## Get started

Skia 3 doesn't run in Expo Go, so the app runs as a development build. You need Xcode for iOS or Android Studio for Android.

1. Install dependencies

   ```bash
   npm install
   ```

2. Build the app and start it in the iOS Simulator or the Android emulator

   ```bash
   npx expo run:ios
   ```

   ```bash
   npx expo run:android
   ```

   This generates the native `ios` or `android` folder on the first run. After that, `npx expo start` is enough as long as you don't change native dependencies.

3. Tap a slice to select it, and tap "Generate new data" to animate the chart with new values.

## Where to find what

| File | What it does |
| --- | --- |
| [`components/pie-chart.tsx`](components/pie-chart.tsx) | Calculates the slices, runs the entry animation and handles taps |
| [`components/pie-slice.tsx`](components/pie-slice.tsx) | Draws one slice and springs its stroke width when the selection changes |
| [`lib/charts/draw.ts`](lib/charts/draw.ts) | Builds an arc path with `Skia.PathBuilder` |
| [`lib/charts/hit-test.ts`](lib/charts/hit-test.ts) | Finds the slice under a touch |
| [`lib/charts/constants.ts`](lib/charts/constants.ts) | Sizes, stroke width and the gap between slices |
| [`app/index.tsx`](app/index.tsx) | Demo screen with random data |

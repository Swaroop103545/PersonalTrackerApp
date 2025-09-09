// import React from 'react';
// import { View, StyleSheet } from 'react-native';
// import { useThemeContext } from '../context/ThemeContext';

// type ProgressBarProps = {
//   progress?: number;
//   color?: string;
//   trackColor?: string;
//   height?: number;
// };

// export default function ProgressBar({ progress = 0, color, trackColor, height }: ProgressBarProps) {
//   const pct = Math.max(0, Math.min(1, progress));
//   const { colors } = useThemeContext();
//   const resolvedTrack = trackColor ?? colors.border;
//   const resolvedFill = color ?? colors.success;
//   const barHeight = typeof height === 'number' ? height : 8;
//   return (
//     <View style={[styles.container, { backgroundColor: resolvedTrack, height: barHeight }]}> 
//       <View style={[styles.fill, { width: `${pct * 100}%`, backgroundColor: resolvedFill }]} />
//     </View>
//   );
// }


// const styles = StyleSheet.create({
//   container: {
//     borderRadius: 10,
//     overflow: 'hidden',
//     marginVertical: 12,
//   },
//   fill: { height: '100%' },
// });

import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';

type ProgressBarProps = {
  progress?: number; // 0 to 1
  color?: string;
  trackColor?: string;
  height?: number;
  animate?: boolean;
};

export default function ProgressBar({ progress = 0, color, trackColor, height, animate = true }: ProgressBarProps) {
  const { colors } = useThemeContext();
  const resolvedTrack = trackColor ?? colors.border;
  const resolvedFill = color ?? colors.success;
  const barHeight = typeof height === 'number' ? height : 8;

  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animate) {
      Animated.timing(animatedValue, {
        toValue: progress,
        duration: 800,
        useNativeDriver: false,
      }).start();
    } else {
      animatedValue.setValue(progress);
    }
  }, [progress, animate]);

  const widthInterpolated = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.container, { backgroundColor: resolvedTrack, height: barHeight }]}>
      <Animated.View style={[styles.fill, { width: widthInterpolated, backgroundColor: resolvedFill }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 12,
  },
  fill: { height: '100%' },
});

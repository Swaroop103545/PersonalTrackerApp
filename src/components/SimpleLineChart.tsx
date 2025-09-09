import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export default function SimpleLineChart({ width = 300, height = 120, stroke = '#8bd19a' }: { width?: number; height?: number; stroke?: string }) {
  const points = [5, 30, 18, 40, 22, 60, 35, 70, 30, 80];
  const max = 100;
  const stepX = width / (points.length - 1);
  const path = points
    .map((p, i) => {
      const x = i * stepX;
      const y = height - (p / max) * height;
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ');

  return (
    <View>
      <Svg width={width} height={height}>
        <Path d={path} stroke={stroke} strokeWidth={3} fill="none" />
      </Svg>
    </View>
  );
}



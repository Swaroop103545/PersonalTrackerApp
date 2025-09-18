import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import Svg, { G, Circle } from "react-native-svg";

interface DonutChartProps {
  data: { value: number; color: string }[];
  animatedValue: Animated.Value;
  radius?: number;
  strokeWidth?: number;
}

const DonutChart: React.FC<DonutChartProps> = ({
  data,
  animatedValue,
  radius = 50,
  strokeWidth = 12,
}) => {
  const circumference = 2 * Math.PI * radius;
  const total = data.reduce((sum, item) => sum + item.value, 0);

  let offset = 0;

  return (
    <View style={styles.container}>
      <Svg width={radius * 2} height={radius * 2}>
        <G rotation="-90" originX={radius} originY={radius}>
          {data.map((slice, i) => {
            const percentage = slice.value / total;
            const strokeDasharray = `${circumference * percentage} ${circumference}`;
            const animatedOffset = animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [circumference, circumference * (1 - percentage) - offset],
            });

            offset += circumference * percentage;

            return (
              <AnimatedCircle
                key={i}
                cx={radius}
                cy={radius}
                r={radius}
                stroke={slice.color}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={animatedOffset}
                strokeLinecap="round"
                fill="transparent"
              />
            );
          })}
        </G>
      </Svg>

      <View style={styles.centerText}>
        <Text style={styles.amount}>$1,250</Text>
        <Text style={styles.label}>Total Spent</Text>
      </View>
    </View>
  );
};

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const styles = StyleSheet.create({
  container: { justifyContent: "center", alignItems: "center" },
  centerText: { position: "absolute", alignItems: "center" },
  amount: { fontSize: 18, fontWeight: "700", color: "#fff" },
  label: { fontSize: 12, color: "#9ca3af" },
});

export default DonutChart;

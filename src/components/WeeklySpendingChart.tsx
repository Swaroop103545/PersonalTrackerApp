import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { BarChart, Grid } from "react-native-svg-charts";
import colors from "../theme/colors";

interface WeeklySpendingChartProps {
  totalSpent: number;
  data: number[];
  labels?: string[]; // optional day labels
}

const WeeklySpendingChart: React.FC<WeeklySpendingChartProps> = ({
  totalSpent,
  data,
  labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
}) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.label}>Total Spent</Text>
          <Text style={styles.amount}>${totalSpent.toLocaleString()}</Text>
        </View>
        <Text style={styles.weekLabel}>This Week</Text>
      </View>

      {/* Bar Graph */}
      <BarChart
        style={{ height: 140 }}
        data={data}
        svg={{ fill: colors.seaGreen, rx: 20, ry: 20 }}
        spacingInner={0.4}
        contentInset={{ top: 10, bottom: 10 }}
        yAccessor={({ item }) => item}
      >
        <Grid direction={Grid.Direction.HORIZONTAL} svg={{ stroke: "transparent" }} />
      </BarChart>

      {/* Day Labels */}
      <View style={styles.labelsRow}>
        {labels.map((day, index) => (
          <Text key={index} style={styles.dayLabel}>
            {day}
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#111827", // Dark background
    borderRadius: 12,
    padding: 16,
    margin: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  label: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  amount: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  weekLabel: {
    color: "#9CA3AF",
    fontSize: 12,
    alignSelf: "center",
  },
  labelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingHorizontal: 4,
  },
  dayLabel: {
    color: "#9CA3AF",
    fontSize: 12,
    textAlign: "center",
    flex: 1,
  },
});

export default WeeklySpendingChart;

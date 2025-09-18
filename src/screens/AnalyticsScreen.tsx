import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Image,
} from "react-native";
import DonutChart from "../components/DonutChart";

const AnalyticsScreen = () => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  }, []);

  // Chart Data
  const chartData = [
    { value: 450, color: "#3b82f6", label: "Food" },
    { value: 300, color: "#8b5cf6", label: "Transportation" },
    { value: 200, color: "#ef4444", label: "Entertainment" },
    { value: 150, color: "#f59e0b", label: "Utilities" },
    { value: 150, color: "#22c55e", label: "Shopping" },
  ];

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <ScrollView style={styles.container}>
      {/* Header Tabs */}
      <View style={styles.tabRow}>
        {["Weekly", "Monthly", "Yearly"].map((tab, index) => (
          <Text
            key={index}
            style={[
              styles.tabText,
              tab === "Monthly" && styles.tabTextActive,
            ]}
          >
            {tab}
          </Text>
        ))}
      </View>

      {/* Expenses by Category */}
      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>Expenses by Category</Text>
          <Text style={styles.trendNegative}>-5%</Text>
        </View>

        <View style={styles.chartContainer}>
          {/* Donut Chart */}
          <DonutChart data={chartData} animatedValue={animatedValue} />

          {/* Legend */}
          <View style={styles.legend}>
            {chartData.map((item, i) => (
              <View key={i} style={styles.legendItem}>
                <View
                  style={[styles.legendDot, { backgroundColor: item.color }]}
                />
                <Text style={styles.legendText}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Monthly Expense Trends */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Monthly Expense Trends</Text>
        <View style={styles.trendBox}>
          <Text style={styles.trendPlaceholder}>[ Chart Placeholder ]</Text>
        </View>
      </View>

      {/* Highlights */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Highlights</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Biggest Expense Category</Text>
          <View style={styles.rowBetween}>
            <Text style={styles.cardSubtitle}>Food</Text>
            <Text style={styles.cardValue}>$450</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Savings Ratio</Text>
          <View style={styles.rowBetween}>
            <Text style={styles.cardSubtitle}>Compared to last month</Text>
            <Text style={styles.cardPositive}>20%</Text>
          </View>
        </View>
      </View>

      {/* AI Insight */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>AI Insight</Text>
        <View style={styles.aiCard}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            }}
            style={styles.aiImage}
          />
          <View style={styles.aiOverlay} />
          <View style={styles.aiTextContainer}>
            <Text style={styles.aiText}>
              Consider reducing dining out expenses to improve your savings rate.
            </Text>
            <Text style={styles.aiSubText}>
              Personalized advice based on your spending.
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default AnalyticsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 16 },
  tabRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 12,
  },
  tabText: {
    color: "#9ca3af",
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: "600",
  },
  tabTextActive: {
    color: "#fff",
    borderBottomWidth: 2,
    borderBottomColor: "#22c55e",
    paddingBottom: 4,
  },
  section: { marginBottom: 24 },
  sectionTitle: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 12,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  trendNegative: { color: "#ef4444", fontWeight: "600" },
  chartContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  legend: { marginLeft: 24 },
  legendItem: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  legendText: { color: "#fff", fontSize: 13 },
  trendBox: {
    height: 140,
    backgroundColor: "#111827",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  trendPlaceholder: { color: "#6b7280" },
  card: {
    backgroundColor: "#111827",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: { color: "#9ca3af", fontSize: 13, marginBottom: 6 },
  cardSubtitle: { color: "#fff", fontSize: 14 },
  cardValue: { color: "#fff", fontWeight: "700" },
  cardPositive: { color: "#22c55e", fontWeight: "700" },
  aiCard: {
    borderRadius: 12,
    overflow: "hidden",
    height: 140,
  },
  aiImage: { width: "100%", height: "100%", position: "absolute" },
  aiOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  aiTextContainer: {
    position: "absolute",
    bottom: 12,
    left: 12,
    right: 12,
  },
  aiText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    marginBottom: 4,
  },
  aiSubText: { color: "#d1d5db", fontSize: 12 },
});
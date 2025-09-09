import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Header, ProgressBar, Card } from "../components"
import { useThemeContext } from '../context/ThemeContext';

export default function ProgressScreen() {
  const { colors } = useThemeContext();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="Progress" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.heading, { color: colors.textPrimary }]}>Today</Text>
        <Card title="Steps" subtitle="Goal: 10,000">
          <ProgressBar progress={0.62} />
          <Text style={{ color: colors.textSecondary }}>6,234 / 10,000</Text>
        </Card>
        <Card title="Calories" subtitle="Goal: 2,500">
          <ProgressBar progress={0.74} />
          <Text style={{ color: colors.textSecondary }}>1,850 / 2,500</Text>
        </Card>
        <Card title="Sleep" subtitle="Goal: 8h">
          <ProgressBar progress={0.91} />
          <Text style={{ color: colors.textSecondary }}>7h 30m / 8h</Text>
        </Card>

        <Text style={[styles.heading, { color: colors.textPrimary, marginTop: 8 }]}>This Week</Text>
        <Card title="Workouts" subtitle="Goal: 5">
          <ProgressBar progress={0.6} />
          <Text style={{ color: colors.textSecondary }}>3 / 5</Text>
        </Card>
        <Card title="Active Minutes" subtitle="Goal: 200">
          <ProgressBar progress={0.75} />
          <Text style={{ color: colors.textSecondary }}>150 / 200</Text>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },
});

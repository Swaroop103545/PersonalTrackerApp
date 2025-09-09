import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Header, SimpleLineChart } from '../components';
import { Colors } from '../utils/colors';
import { useThemeContext } from '../context/ThemeContext';

type RiskItem = { id: string; name: string; level: 'Low' | 'Mild' | 'Moderate' | 'High'; color: string };
type Section = { id: string; title: string; items: RiskItem[] };

const SECTIONS: Section[] = [
  {
    id: 'neuro',
    title: 'Neuro',
    items: [
      { id: 'sleep', name: 'Sleep Quality', level: 'Mild', color: '#E5D36D' },
      { id: 'stress', name: 'Stress Levels', level: 'Moderate', color: '#F39C12' },
    ],
  },
  {
    id: 'cardio',
    title: 'Cardio',
    items: [
      { id: 'bp', name: 'Blood Pressure', level: 'Low', color: '#27AE60' },
      { id: 'chol', name: 'Cholesterol', level: 'High', color: '#E74C3C' },
    ],
  },
  {
    id: 'resp',
    title: 'Respiratory',
    items: [{ id: 'lung', name: 'Lung Capacity', level: 'Low', color: '#27AE60' }],
  },
  {
    id: 'digest',
    title: 'Digestive',
    items: [{ id: 'gut', name: 'Gut Health', level: 'Moderate', color: '#F39C12' }],
  },
];

const PERIODS = ['Week', 'Month', '3 Months'] as const;

export default function RiskOMeterScreen() {
  const { colors } = useThemeContext();
  const [periodIdx, setPeriodIdx] = useState(1);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="Risk-o-meter" showBackButton />
      <ScrollView contentContainerStyle={styles.container}>
        {SECTIONS.map((section) => (
          <View key={section.id} style={{ marginBottom: 10 }}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item) => (
              <View key={item.id} style={styles.rowWrap}>
                <View style={styles.iconBox} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>{item.name}</Text>
                  <Text style={styles.rowSub}>Low risk</Text>
                </View>
                <Text style={[styles.levelText, { color: item.color }]}>{labelFor(item.level)}</Text>
              </View>
            ))}
          </View>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 8 }]}>Historical Trends</Text>

        <View style={styles.segmented}>
          {PERIODS.map((p, i) => (
            <TouchableOpacity key={p} onPress={() => setPeriodIdx(i)} style={[styles.segmentBtn, periodIdx === i && styles.segmentActive]}>
              <Text style={[styles.segmentText, periodIdx === i && styles.segmentTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {SECTIONS.map((section) => (
          <View key={`chart-${section.id}`} style={{ marginTop: 14 }}>
            <Text style={styles.chartHeading}>{section.title}</Text>
            <Text style={styles.chartSub}>Last Month <Text style={{ color: '#2ecc71' }}>+5%</Text></Text>
            <View style={styles.chartPlaceholder}>
              <SimpleLineChart width={300} height={120} />
            </View>
            <View style={styles.weekRow}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                <Text key={d} style={styles.weekTxt}>{d}</Text>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function labelFor(level: RiskItem['level']) {
  if (level === 'Low') return 'Green';
  if (level === 'Mild') return 'Yellow';
  if (level === 'Moderate') return 'Orange';
  return 'Red';
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  sectionTitle: {
    color: '#e7eadf',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  rowWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#273024',
    marginRight: 12,
  },
  rowTitle: { color: '#fff', fontSize: 14, fontWeight: '700' },
  rowSub: { color: '#8c8f86', fontSize: 12, marginTop: 2 },
  levelText: { fontWeight: '700' },
  segmented: {
    backgroundColor: '#3b442f',
    borderRadius: 10,
    flexDirection: 'row',
    padding: 4,
    marginTop: 8,
  },
  segmentBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 8 },
  segmentActive: { backgroundColor: '#2e3624' },
  segmentText: { color: '#cfd6c4' },
  segmentTextActive: { color: '#fff', fontWeight: '700' },
  chartHeading: { color: '#e7eadf', fontSize: 22, fontWeight: '800', marginTop: 6 },
  chartSub: { color: '#a2a795', marginBottom: 8 },
  chartPlaceholder: {
    height: 140,
    backgroundColor: '#1a2119',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#273024',
  },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  weekTxt: { color: '#a2a795', fontSize: 12 },
});



import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Header } from '../components';
import { useThemeContext } from '../context/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function SummaryScreen() {
  const { colors } = useThemeContext();

  const todaySummary = {
    steps: 8234,
    calories: 420,
    activeMinutes: 67,
    distance: 6.2
  };

  const weeklySteps = [
    { day: 'Mon', steps: 6500, isToday: false },
    { day: 'Tue', steps: 7200, isToday: false },
    { day: 'Wed', steps: 5800, isToday: false },
    { day: 'Thu', steps: 8100, isToday: false },
    { day: 'Fri', steps: 6900, isToday: false },
    { day: 'Sat', steps: 7500, isToday: false },
    { day: 'Sun', steps: 8234, isToday: true }
  ];

  const dailyGoals = [
    { id:'1', title:'Steps Goal', current:8234, target:10000, icon:'walk', color:'#2196F3', bg:'#E3F2FD' },
    { id:'2', title:'Calories Goal', current:420, target:500, icon:'fire', color:'#FF9800', bg:'#FFF3E0' },
    { id:'3', title:'Active Minutes', current:67, target:60, icon:'timer', color:'#4CAF50', bg:'#E8F5E8' }
  ];

  const recent = [
    { id:'1', name:'Running', info:'45 min • 5.2 km • 350 cal', time:'7:30 AM', icon:'run', color:'#4CAF50' },
    { id:'2', name:'Strength Training', info:'60 min • 280 cal', time:'6:00 PM', icon:'dumbbell', color:'#4CAF50' },
    { id:'3', name:'Cycling', info:'30 min • 8.5 km • 200 cal', time:'8:00 AM', icon:'bike', color:'#4CAF50' }
  ];

  const maxSteps = Math.max(...weeklySteps.map(d => d.steps));

  const renderSummaryItem = (icon: string, value: string | number, label: string, color: string) => (
    <View style={[styles.summaryItem, { backgroundColor: colors.card }]}>
      <View style={[styles.summaryIcon, { backgroundColor: color }]}>
        <Icon name={icon} size={24} color="white" />
      </View>
      <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>{value}</Text>
      <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );

  const renderGoal = ({ item }: { item: any }) => {
    const progress = Math.min(item.current / item.target * 100, 100);
    const done = item.current >= item.target;
    return (
      <View style={[styles.goalCard, { backgroundColor: item.bg }]}>
        <View style={styles.goalHeader}>
          <View style={[styles.goalIcon, { backgroundColor: item.color }]}>
            <Icon name={item.icon} size={20} color="#fff" />
          </View>
          <Text style={[styles.goalTitle, { color: colors.textPrimary }]}>{item.title}</Text>
          <Text style={[styles.goalNumbers, { color: colors.textSecondary }]}>
            {item.current.toLocaleString()} / {item.target.toLocaleString()}
          </Text>
        </View>
        <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
          <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: item.color }]} />
        </View>
        <View style={styles.goalFooter}>
          {done ? (
            <View style={styles.goalAchieved}>
              <Icon name="check" size={16} color="#4CAF50" />
              <Text style={{ color: '#4CAF50', fontWeight: '700', marginLeft: 6 }}>Goal Achieved!</Text>
            </View>
          ) : (
            <Text style={{ color: colors.textSecondary }}>{Math.round(progress)}% Complete</Text>
          )}
        </View>
      </View>
    );
  };

  const renderActivity = ({ item }: { item: any }) => (
    <TouchableOpacity style={[styles.activityCard, { backgroundColor: colors.card }]}>
      <View style={styles.activityContent}>
        <View style={styles.activityLeft}>
          <View style={[styles.activityIcon, { backgroundColor: item.color }]}>
            <Icon name={item.icon} size={20} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.activityName, { color: colors.textPrimary }]}>{item.name}</Text>
            <Text style={[styles.activityInfo, { color: colors.textSecondary }]}>{item.info}</Text>
          </View>
        </View>
        <Text style={{ color: colors.textSecondary }}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="Activity" rightComponent={<Icon name="calendar" size={24} color={colors.textPrimary} />} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Today Summary */}
        <View style={styles.pillWrap}>
          <Text style={styles.pill}>Showing data for: Today</Text>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Today's Summary</Text>
        <View style={styles.summaryRow}>
          {renderSummaryItem('walk', todaySummary.steps.toLocaleString(), 'Steps', '#4CAF50')}
          {renderSummaryItem('fire', todaySummary.calories, 'Calories', '#FF9800')}
          {renderSummaryItem('timer', todaySummary.activeMinutes, 'Active Min', '#2196F3')}
          {renderSummaryItem('ruler', `${todaySummary.distance} km`, 'Distance', '#9C27B0')}
      </View>

        {/* Weekly Steps */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Weekly Steps</Text>
        <View style={[styles.chartCard, { backgroundColor: colors.card }]}>
          <View style={styles.barChart}>
            {weeklySteps.map((d, i) => (
              <View key={i} style={styles.barCol}>
                <View style={styles.barWrap}>
                  <View style={[styles.bar, { height: `${(d.steps/maxSteps)*100}%`, backgroundColor: d.isToday ? '#20B2AA' : '#333' }]} />
                </View>
                <Text style={[styles.day, { color: colors.textSecondary }]}>{d.day}</Text>
              </View>
            ))}
      </View>
          <View style={{ alignItems: 'center', marginTop: 8 }}>
            <Text style={[styles.chartTitle, { color: colors.textPrimary }]}>{todaySummary.steps.toLocaleString()} steps today</Text>
            <Text style={{ color: '#4CAF50', fontWeight: '600' }}>+12% from last week</Text>
      </View>
      </View>

        {/* Daily Goals */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Daily Goals</Text>
        <FlatList data={dailyGoals} renderItem={renderGoal} keyExtractor={(i)=>i.id} scrollEnabled={false} />

        {/* Recent Activities */}
        <View style={styles.activitiesHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Recent Activities</Text>
          <TouchableOpacity><Text style={{ color: '#2196F3', fontWeight: '600' }}>See All</Text></TouchableOpacity>
      </View>
        <FlatList data={recent} renderItem={renderActivity} keyExtractor={(i)=>i.id} scrollEnabled={false} />
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  pillWrap: { marginTop: 12, marginBottom: 12 },
  pill: { backgroundColor: '#E8F5E8', color: '#2E7D32', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 18, alignSelf: 'flex-start', fontWeight: '600' },
  sectionTitle: { fontSize: 20, fontWeight: '700', marginBottom: 16, marginTop: 6 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  summaryItem: { flex: 1, alignItems: 'center', padding: 16, borderRadius: 16, marginHorizontal: 4, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  summaryIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  summaryValue: { fontSize: 18, fontWeight: '700', marginBottom: 4 },
  summaryLabel: { fontSize: 12, fontWeight: '500' },
  chartCard: { borderRadius: 16, padding: 20, marginBottom: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  barChart: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120 },
  barCol: { flex: 1, alignItems: 'center' },
  barWrap: { height: 100, justifyContent: 'flex-end', marginBottom: 8 },
  bar: { width: 22, borderRadius: 11 },
  day: { fontSize: 12, fontWeight: '500' },
  chartTitle: { fontSize: 16, fontWeight: '700', marginBottom: 2 },
  // Goals
  goalCard: { borderRadius: 16, padding: 16, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  goalHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  goalIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  goalTitle: { fontSize: 16, fontWeight: '700', flex: 1 },
  goalNumbers: { fontSize: 14 },
  progressBar: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4 },
  goalFooter: { marginTop: 8, flexDirection: 'row', justifyContent: 'flex-end' },
  goalAchieved: { flexDirection: 'row', alignItems: 'center' },
  // Activities
  activitiesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 12 },
  activityCard: { borderRadius: 16, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  activityContent: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  activityLeft: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  activityIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  activityName: { fontSize: 16, fontWeight: '700' },
  activityInfo: { fontSize: 12, marginTop: 2 },
});

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, FlatList, TouchableOpacity, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import LinearGradient from 'react-native-linear-gradient';
import { ProgressBar, Header } from '../components';
import { RootState } from '../redux/store/store';
import { updateStreak } from '../redux/slices/userSlice';
import { useThemeContext } from '../context/ThemeContext';
import { metricMap } from '../utils/habitUtils';

export default function DashboardScreen({navigation}: any) {
  const { colors } = useThemeContext();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user) ?? { name: 'Guest' };
  const streak = useSelector((state: RootState) => state.user.streak);
  const goals = useSelector((state: RootState) => state.goal.goals);

  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  useEffect(() => {
    dispatch(updateStreak());
  }, [dispatch]);

  const renderStars = (value: number) => (
    <View style={styles.starRow}>
      {[1, 2, 3, 4, 5].map(i => (
        <Icon
          key={i}
          name={i <= Math.round(value) ? 'star' : 'star-outline'}
          size={18}
          color="#FFD700"
          style={{ marginRight: 2 }}
        />
      ))}
    </View>
  );

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dailyProgress = [70, 85, 60, 50, 90, 100, 80]; // placeholder %, can come from Redux

  const totalTarget = goals.reduce((sum, g) => sum + Number(g.targetValue || 0), 0);
  const totalCurrent = goals.reduce((sum, g) => sum + Number(g.currentValue || 0), 0);
  const overallProgress = totalTarget > 0 ? (totalCurrent / totalTarget) * 100 : 0;

  const handleDayPress = (index: number) => {
    setSelectedDay(index);
    setTooltipVisible(true);
  };

  return (
    <LinearGradient colors={['#F0F4FF', '#FFFFFF']} style={{ flex: 1 }}>
      <Header 
        variant="dashboard"
        showUserInfo={true}
        showStreak={true}
        showNotifications={true}
        onProfilePress={() => navigation.navigate("Workouts")}
        onNotificationPress={() => console.log('Notifications pressed')}
      />
      <ScrollView contentContainerStyle={styles.container}>

        {/* Weekly Timeline */}
        <View style={[styles.timelineCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.timelineTitle, { color: colors.textPrimary }]}>Weekly Overview</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={weekDays}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={{ paddingVertical: 10 }}
            renderItem={({ item, index }) => (
              <TouchableOpacity onPress={() => handleDayPress(index)} style={styles.dayCircleContainer}>
                <AnimatedCircularProgress
                  size={50}
                  width={6}
                  fill={dailyProgress[index]}
                  tintColor="#2BB673"
                  backgroundColor={colors.border}
                  rotation={0}
                  lineCap="round"
                >
                  {(fill: number) => (
                    <Text style={[styles.dayProgressText, { color: colors.textPrimary }]}>
                      {Math.round(fill)}%
                    </Text>
                  )}
                </AnimatedCircularProgress>
                <Text style={[styles.dayLabel, { color: colors.textSecondary }]}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Tooltip Modal */}
        <Modal
          visible={tooltipVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setTooltipVisible(false)}
        >
          <View style={styles.tooltipBackdrop}>
            <View style={[styles.tooltipCard, { backgroundColor: colors.card }]}>
              <Text style={[styles.tooltipTitle, { color: colors.textPrimary }]}>
                {weekDays[selectedDay ?? 0]}'s Progress
              </Text>
              {goals.map(goal => {
                const progress = Number(goal.currentValue || 0) / Number(goal.targetValue || 1);
                return (
                  <View key={goal.id} style={{ marginBottom: 6 }}>
                    <Text style={{ color: colors.textSecondary }}>{goal.goalName}</Text>
                    <ProgressBar progress={progress} color={metricMap[goal.metric]?.color || '#2BB673'} trackColor={colors.border} />
                  </View>
                );
              })}
              <TouchableOpacity onPress={() => setTooltipVisible(false)} style={styles.closeBtn}>
                <Text style={{ color: '#fff', fontWeight: '700' }}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Overall Progress */}
        <View style={[styles.summaryCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.summaryTitle, { color: colors.textPrimary }]}>Today's Progress</Text>
          <AnimatedCircularProgress
            size={140}
            width={14}
            fill={overallProgress}
            tintColor="#2BB673"
            backgroundColor={colors.border}
            rotation={0}
            lineCap="round"
          >
            {(fill: number) => (
              <View style={styles.percentWrap}>
                <Text style={[styles.percent, { color: colors.textPrimary }]}>{Math.round(fill)}%</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Complete</Text>
              </View>
            )}
          </AnimatedCircularProgress>
        </View>

        {/* Dynamic Habit Cards */}
        {goals.map(goal => {
          const { icon, color, bg } = metricMap[goal.metric] || { icon: 'help-circle', color: '#ccc', bg: '#999' };
          const progress = Number(goal.currentValue || 0) / Number(goal.targetValue || 1);

          return (
            <View key={goal.id} style={[styles.habitCard, { backgroundColor: colors.card }]}>
              <View style={[styles.iconCircle, { backgroundColor: bg }]}>
                <Icon name={icon} size={40} color="#fff" />
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.habitTitle, { color: colors.textPrimary }]}>{goal.goalName}</Text>
                  <Text style={[styles.habitValue, { color: colors.textSecondary }]}>
                    {goal.currentValue} / {goal.targetValue}
                  </Text>
                </View>
                <ProgressBar progress={progress} color={color} trackColor={colors.border} />
                <View style={[styles.rowBetween, { marginTop: 6 }]}>
                  {renderStars((goal as any).rating || 0)}
                  <Text style={[styles.habitValue, { color: colors.textSecondary }]}>
                    {((goal as any).rating || 0).toFixed(1)}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 32 },
  timelineCard: { borderRadius: 16, padding: 14, marginBottom: 24 },
  timelineTitle: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  dayCircleContainer: { alignItems: 'center', marginHorizontal: 6 },
  dayLabel: { marginTop: 4, fontSize: 12, fontWeight: '600' },
  dayProgressText: { fontSize: 10, fontWeight: '700' },
  tooltipBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.2)', justifyContent: 'center', alignItems: 'center' },
  tooltipCard: { width: 250, padding: 16, borderRadius: 14 },
  tooltipTitle: { fontSize: 16, fontWeight: '800', marginBottom: 12 },
  closeBtn: { marginTop: 12, backgroundColor: '#2BB673', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  summaryCard: { borderRadius: 16, paddingVertical: 20, paddingHorizontal: 12, marginBottom: 24, alignItems: 'center' },
  summaryTitle: { fontSize: 18, fontWeight: '800', marginBottom: 16 },
  percentWrap: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  percent: { fontSize: 30, fontWeight: '900' },
  habitCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, marginBottom: 16 },
  iconCircle: { width: 70, height: 70, borderRadius: 35, alignItems: 'center', justifyContent: 'center' },
  habitTitle: { fontSize: 16, fontWeight: '800' },
  habitValue: { fontSize: 13, fontWeight: '600' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  starRow: { flexDirection: 'row', alignItems: 'center' },
});

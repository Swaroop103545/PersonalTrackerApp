import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { Header } from "../components";
import { useThemeContext } from "../context/ThemeContext";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const ActivityScreen = () => {
  const { colors } = useThemeContext();
  const [selectedDate, setSelectedDate] = useState('Today');

  // Sample data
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
    {
      id: '1',
      title: 'Steps Goal',
      current: 8234,
      target: 10000,
      icon: 'walk',
      color: '#2196F3',
      bgColor: '#E3F2FD'
    },
    {
      id: '2',
      title: 'Calories Goal',
      current: 420,
      target: 500,
      icon: 'fire',
      color: '#FF9800',
      bgColor: '#FFF3E0'
    },
    {
      id: '3',
      title: 'Active Minutes',
      current: 67,
      target: 60,
      icon: 'timer',
      color: '#4CAF50',
      bgColor: '#E8F5E8'
    }
  ];

  const recentActivities = [
    {
      id: '1',
      name: 'Running',
      date: 'Today',
      details: '45 min • 5.2 km • 350 cal',
      time: '7:30 AM',
      icon: 'run',
      color: '#4CAF50'
    },
    {
      id: '2',
      name: 'Strength Training',
      date: 'Today',
      details: '60 min • 280 cal',
      time: '6:00 PM',
      icon: 'dumbbell',
      color: '#4CAF50'
    },
    {
      id: '3',
      name: 'Cycling',
      date: 'Today',
      details: '30 min • 8.5 km • 200 cal',
      time: '8:00 AM',
      icon: 'bike',
      color: '#4CAF50'
    }
  ];

  const getMaxSteps = () => {
    return Math.max(...weeklySteps.map(day => day.steps));
  };

  const renderSummaryItem = (icon: string, value: string | number, label: string, color: string) => (
    <View style={[styles.summaryItem, { backgroundColor: colors.card }]}>
      <View style={[styles.summaryIcon, { backgroundColor: color }]}>
        <Icon name={icon} size={24} color="white" />
      </View>
      <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>{value}</Text>
      <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );

  const renderBarChart = () => {
    const maxSteps = getMaxSteps();
    
    return (
      <View style={styles.barChart}>
        {weeklySteps.map((day, index) => {
          const height = (day.steps / maxSteps) * 100;
          return (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barWrapper}>
                <View 
                  style={[
                    styles.bar, 
                    { 
                      height: `${height}%`,
                      backgroundColor: day.isToday ? '#20B2AA' : colors.textSecondary
                    }
                  ]} 
                />
              </View>
              <Text style={[styles.dayLabel, { color: colors.textSecondary }]}>{day.day}</Text>
            </View>
          );
        })}
      </View>
    );
  };

  const renderGoalItem = ({ item }: { item: any }) => {
    const progress = Math.min((item.current / item.target) * 100, 100);
    const isCompleted = item.current >= item.target;
    
    return (
      <View style={[styles.goalCard, { backgroundColor: item.bgColor }]}>
        <View style={styles.goalHeader}>
          <View style={[styles.goalIcon, { backgroundColor: item.color }]}>
            <Icon name={item.icon} size={20} color="white" />
          </View>
          <Text style={[styles.goalTitle, { color: colors.textPrimary }]}>{item.title}</Text>
        </View>
        
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <View 
              style={[
                styles.progressFill, 
                { 
                  width: `${progress}%`,
                  backgroundColor: item.color
                }
              ]} 
            />
          </View>
          <View style={styles.progressInfo}>
            <Text style={[styles.progressText, { color: colors.textPrimary }]}>
              {item.current.toLocaleString()} / {item.target.toLocaleString()}
            </Text>
            {isCompleted ? (
              <View style={styles.completedContainer}>
                <Icon name="check" size={16} color="#4CAF50" />
                <Text style={[styles.completedText, { color: '#4CAF50' }]}>Goal Achieved!</Text>
              </View>
            ) : (
              <Text style={[styles.progressPercent, { color: colors.textSecondary }]}>
                {Math.round(progress)}% Complete
              </Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  const renderActivityItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={[styles.activityCard, { backgroundColor: colors.card }]}>
      <View style={styles.activityContent}>
        <View style={styles.activityLeft}>
          <View style={[styles.activityIcon, { backgroundColor: item.color }]}>
            <Icon name={item.icon} size={20} color="white" />
          </View>
          <View style={styles.activityDetails}>
            <Text style={[styles.activityName, { color: colors.textPrimary }]}>{item.name}</Text>
            <Text style={[styles.activityDate, { color: colors.textSecondary }]}>{item.date}</Text>
            <Text style={[styles.activityInfo, { color: colors.textSecondary }]}>{item.details}</Text>
          </View>
        </View>
        <View style={styles.activityRight}>
          <Text style={[styles.activityTime, { color: colors.textSecondary }]}>{item.time}</Text>
          <Icon name="chevron-right" size={24} color={colors.textSecondary} />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header 
        title="Activity"
        rightComponent={
          <TouchableOpacity onPress={() => console.log('Calendar pressed')}>
            <Icon name="calendar" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        }
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Date Filter */}
        <View style={styles.dateFilter}>
          <TouchableOpacity style={[styles.dateButton, { backgroundColor: '#E8F5E8' }]}>
            <Text style={[styles.dateButtonText, { color: '#4CAF50' }]}>
              Showing data for: {selectedDate}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Today's Summary */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Today's Summary</Text>
        <View style={styles.summaryContainer}>
          {renderSummaryItem('walk', todaySummary.steps.toLocaleString(), 'Steps', '#4CAF50')}
          {renderSummaryItem('fire', todaySummary.calories, 'Calories', '#FF9800')}
          {renderSummaryItem('timer', todaySummary.activeMinutes, 'Active Min', '#2196F3')}
          {renderSummaryItem('ruler', `${todaySummary.distance} km`, 'Distance', '#9C27B0')}
        </View>

        {/* Weekly Steps */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Weekly Steps</Text>
        <View style={[styles.chartCard, { backgroundColor: colors.card }]}>
          {renderBarChart()}
          <View style={styles.chartFooter}>
            <Text style={[styles.chartSummary, { color: colors.textPrimary }]}>
              {todaySummary.steps.toLocaleString()} steps today
            </Text>
            <Text style={[styles.chartComparison, { color: '#4CAF50' }]}>
              +12% from last week
            </Text>
          </View>
        </View>

        {/* Daily Goals */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Daily Goals</Text>
        <FlatList
          data={dailyGoals}
          renderItem={renderGoalItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />

        {/* Recent Activities */}
        <View style={styles.activitiesHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Recent Activities</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAllText, { color: '#2196F3' }]}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={recentActivities}
          renderItem={renderActivityItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      </ScrollView>

      {/* Create Activity Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.createButton}>
          <Icon name="plus" size={24} color="white" />
          <Text style={styles.createButtonText}>Create Activity</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ActivityScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  dateFilter: {
    marginTop: 16,
    marginBottom: 20,
  },
  dateButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  dateButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    marginTop: 20,
  },
  // Summary Section
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  // Chart Section
  chartCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  barChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
    marginBottom: 16,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    height: 100,
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  bar: {
    width: 20,
    borderRadius: 10,
    minHeight: 4,
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  chartFooter: {
    alignItems: 'center',
  },
  chartSummary: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  chartComparison: {
    fontSize: 14,
    fontWeight: '500',
  },
  // Goals Section
  goalCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  goalIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '500',
  },
  completedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completedText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  // Activities Section
  activitiesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '500',
  },
  activityCard: {
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  activityContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  activityLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityDetails: {
    flex: 1,
  },
  activityName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  activityDate: {
    fontSize: 12,
    marginBottom: 2,
  },
  activityInfo: {
    fontSize: 12,
  },
  activityRight: {
    alignItems: 'flex-end',
  },
  activityTime: {
    fontSize: 12,
    marginBottom: 4,
  },
  // Button
  buttonContainer: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  createButton: {
    backgroundColor: '#20B2AA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  createButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
});

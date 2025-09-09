import React, { useState } from "react";
import { View, Text, Image, FlatList, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store/store";
import { RouteProp, useRoute } from "@react-navigation/native";
import { Header } from "../components";
import { useThemeContext } from "../context/ThemeContext";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type WorkoutDetailsRoute = RouteProp<{ WorkoutDetails: { workoutId: string } }, "WorkoutDetails">;

const { width } = Dimensions.get('window');

const WorkoutDetailsScreen = ({navigation}: any) => {
  const { colors } = useThemeContext();
  const route = useRoute<WorkoutDetailsRoute>();
  const { workoutId } = route.params;
  const workout = useSelector((state: RootState) => state.workouts.list.find((w) => w.id === workoutId));
  const [activeTab, setActiveTab] = useState('Overview');

  // Sample workout data
  const sampleWorkout = {
    id: '1',
    title: 'Full Body Strength',
    description: 'This workout targets all major muscle groups for a comprehensive strength training session.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop&crop=center',
    illustration: '🏋️‍♀️',
    stats: {
      activeMinutes: 45,
      calories: 350,
      level: 'Intermediate',
      equipment: 'Minimal'
    },
    exercises: [
      {
        id: '1',
        name: 'Squats',
        sets: 3,
        reps: 10,
        duration: '45 sec',
        calories: 8,
        level: 'Intermediate',
        illustration: '🏋️‍♀️'
      },
      {
        id: '2',
        name: 'Push-ups',
        sets: 3,
        reps: 12,
        duration: '30 sec',
        calories: 6,
        level: 'Beginner',
        illustration: '💪'
      },
      {
        id: '3',
        name: 'Lunges',
        sets: 3,
        reps: 8,
        duration: '40 sec',
        calories: 7,
        level: 'Intermediate',
        illustration: '🦵'
      }
    ]
  };

  const tabs = ['Overview', 'Exercises', 'History'];

  const renderStats = () => (
    <View style={styles.statsContainer}>
      <View style={[styles.statItem, { backgroundColor: colors.card }]}>
        <View style={[styles.statIcon, { backgroundColor: '#4CAF50' }]}>
          <Icon name="timer" size={20} color="white" />
        </View>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Active Minutes</Text>
        <Text style={[styles.statValue, { color: colors.textPrimary }]}>{sampleWorkout.stats.activeMinutes}</Text>
      </View>
      
      <View style={[styles.statItem, { backgroundColor: colors.card }]}>
        <View style={[styles.statIcon, { backgroundColor: '#FF5722' }]}>
          <Icon name="fire" size={20} color="white" />
        </View>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Calories</Text>
        <Text style={[styles.statValue, { color: colors.textPrimary }]}>{sampleWorkout.stats.calories}</Text>
      </View>
      
      <View style={[styles.statItem, { backgroundColor: colors.card }]}>
        <View style={[styles.statIcon, { backgroundColor: '#FFC107' }]}>
          <Icon name="trending-up" size={20} color="white" />
        </View>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Level</Text>
        <Text style={[styles.statValue, { color: colors.textPrimary }]}>{sampleWorkout.stats.level}</Text>
      </View>
      
      <View style={[styles.statItem, { backgroundColor: colors.card }]}>
        <View style={[styles.statIcon, { backgroundColor: '#2196F3' }]}>
          <Icon name="dumbbell" size={20} color="white" />
        </View>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Equipment</Text>
        <Text style={[styles.statValue, { color: colors.textPrimary }]}>{sampleWorkout.stats.equipment}</Text>
      </View>
    </View>
  );

  const renderExerciseItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={[styles.exerciseCard, { backgroundColor: colors.card }]}>
      <View style={styles.exerciseContent}>
        <View style={styles.exerciseLeft}>
          <View style={styles.exerciseIllustration}>
            <Text style={styles.exerciseEmoji}>{item.illustration}</Text>
          </View>
          <View style={styles.exerciseDetails}>
            <Text style={[styles.exerciseName, { color: colors.textPrimary }]}>{item.name}</Text>
            <Text style={[styles.exerciseSpecs, { color: colors.textSecondary }]}>
              {item.sets} sets · {item.reps} reps · {item.duration}
            </Text>
            <View style={styles.exerciseStats}>
              <View style={styles.exerciseStat}>
                <Icon name="fire" size={16} color="#FF5722" />
                <Text style={[styles.exerciseStatText, { color: colors.textSecondary }]}>{item.calories} cal</Text>
              </View>
              <View style={styles.exerciseStat}>
                <Icon name="trending-up" size={16} color="#FFC107" />
                <Text style={[styles.exerciseStatText, { color: colors.textSecondary }]}>{item.level}</Text>
              </View>
            </View>
          </View>
        </View>
        <Icon name="chevron-right" size={24} color={colors.textSecondary} />
      </View>
    </TouchableOpacity>
  );

  if (!workout && !sampleWorkout) return <Text>Workout not found</Text>;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header 
        title="Workout Details"
        showBackButton={true}
        onBackPress={() => console.log('Back pressed')}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Workout Illustration Card */}
        <View style={[styles.illustrationCard, { backgroundColor: colors.card }]}>
          <View style={styles.illustrationContainer}>
            <Text style={styles.workoutIllustration}>{sampleWorkout.illustration}</Text>
            <View style={styles.illustrationElements}>
              <Text style={styles.elementEmoji}>🏋️</Text>
              <Text style={styles.elementEmoji}>⚖️</Text>
              <Text style={styles.elementEmoji}>🏋️</Text>
            </View>
          </View>
        </View>

        {/* Workout Summary */}
        <View style={[styles.summaryCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.workoutTitle, { color: colors.textPrimary }]}>{sampleWorkout.title}</Text>
          <Text style={[styles.workoutDescription, { color: colors.textSecondary }]}>
            {sampleWorkout.description}
          </Text>
          {renderStats()}
        </View>

        {/* Navigation Tabs */}
        <View style={styles.tabsContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && { backgroundColor: colors.card },
                activeTab === tab && styles.activeTab
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[
                styles.tabText,
                { color: activeTab === tab ? colors.textPrimary : colors.textSecondary }
              ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
      </View>

        {/* Content based on active tab */}
        {activeTab === 'Overview' && (
          <View style={styles.tabContent}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Exercises</Text>
      <FlatList
              data={sampleWorkout.exercises}
              renderItem={renderExerciseItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>
        )}

        {activeTab === 'Exercises' && (
          <View style={styles.tabContent}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>All Exercises</Text>
            <FlatList
              data={sampleWorkout.exercises}
              renderItem={renderExerciseItem}
        keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>
        )}

        {activeTab === 'History' && (
          <View style={styles.tabContent}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Workout History</Text>
            <View style={[styles.historyCard, { backgroundColor: colors.card }]}>
              <Text style={[styles.historyText, { color: colors.textSecondary }]}>
                No previous workouts found for this routine.
              </Text>
              <TouchableOpacity
              onPress={() => navigation.navigate("Summary")}
              >
                <Text>Summary</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Start Workout Button */}
      <View style={styles.buttonContainer}>
      <TouchableOpacity style={styles.startButton}>
          <Text style={styles.startButtonText}>Start Workout</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
};

export default WorkoutDetailsScreen;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5' 
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  // Workout Illustration Card
  illustrationCard: {
    borderRadius: 16,
    marginBottom: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  illustrationContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  workoutIllustration: {
    fontSize: 80,
    marginBottom: 16,
  },
  illustrationElements: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: 120,
  },
  elementEmoji: {
    fontSize: 24,
    opacity: 0.7,
  },
  // Workout Summary
  summaryCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  workoutTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  workoutDescription: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  // Stats
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  // Tabs
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTab: {
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
  },
  // Tab Content
  tabContent: {
    marginBottom: 100, // Space for bottom button
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  // Exercise Cards
  exerciseCard: {
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  exerciseContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  exerciseLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  exerciseIllustration: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exerciseEmoji: {
    fontSize: 24,
  },
  exerciseDetails: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  exerciseSpecs: {
    fontSize: 14,
    marginBottom: 8,
  },
  exerciseStats: {
    flexDirection: 'row',
    gap: 16,
  },
  exerciseStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  exerciseStatText: {
    fontSize: 12,
    fontWeight: '500',
  },
  // History
  historyCard: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  historyText: {
    fontSize: 16,
    textAlign: 'center',
  },
  // Button
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  startButton: {
    backgroundColor: '#20B2AA',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
});

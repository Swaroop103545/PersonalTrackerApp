import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ScrollView } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store/store";
import { useNavigation } from "@react-navigation/native";
import { Header } from "../components";
import { useThemeContext } from "../context/ThemeContext";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const WorkoutsScreen = () => {
  const { colors } = useThemeContext();
  const workouts = useSelector((state: RootState) => state.workouts.list);
  const navigation = useNavigation<any>();
  const [searchValue, setSearchValue] = useState('');

  // Sample workout data with images
  const sampleWorkouts = [
    {
      id: '1',
      title: 'Hula Hoop Workout',
      duration: 45,
      level: 'Intermediate',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=center',
      illustration: '🪩'
    },
    {
      id: '2',
      title: 'Strength Training',
      duration: 30,
      level: 'Advanced',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=200&h=200&fit=crop&crop=center',
      illustration: '🏋️'
    },
    {
      id: '3',
      title: 'Yoga Flow',
      duration: 25,
      level: 'Beginner',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&h=200&fit=crop&crop=center',
      illustration: '🧘'
    }
  ];

  const activityStats = [
    { label: 'Steps', value: '5,234', icon: 'walk', color: '#4CAF50' },
    { label: 'Calories', value: '350', icon: 'fire', color: '#FF9800' },
    { label: 'Active Minutes', value: '45', icon: 'timer', color: '#2196F3' }
  ];

  const recommendations = [
    {
      id: '1',
      title: 'Morning Run',
      description: 'Start your day with a refreshing run',
      type: 'New',
      illustration: '🏃‍♂️'
    }
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header 
        title="Workouts"
        showUserInfo={true}
        onProfilePress={() => navigation.navigate('Profile')}
        rightComponent={
          <TouchableOpacity onPress={() => console.log('Settings pressed')}>
            <Icon name="cog" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        }
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <Text style={[styles.greeting, { color: colors.textPrimary }]}>Good Morning!</Text>
        </View>

        {/* Your Workouts Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Your Workouts</Text>
          <FlatList
            data={sampleWorkouts}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.workoutsList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.workoutCard, { backgroundColor: colors.card }]}
                onPress={() => navigation.navigate("WorkoutDetails", { workoutId: item.id })}
              >
                <View style={styles.workoutIllustration}>
                  <Text style={styles.illustrationEmoji}>{item.illustration}</Text>
                </View>
                <Text style={[styles.workoutDuration, { color: colors.textSecondary }]}>
                  {item.duration} min • {item.level}
                </Text>
              </TouchableOpacity>
            )}
            keyExtractor={(item) => item.id}
          />
        </View>

        {/* Today's Activity Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Today's Activity</Text>
          <View style={styles.activityStats}>
            {activityStats.map((stat, index) => (
              <View key={index} style={[styles.statCard, { backgroundColor: colors.card }]}>
                <View style={[styles.statIcon, { backgroundColor: stat.color }]}>
                  <Icon name={stat.icon} size={24} color="white" />
                </View>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{stat.label}</Text>
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>{stat.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recommendations Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Recommendations</Text>
          {recommendations.map((rec) => (
            <TouchableOpacity
              key={rec.id}
              style={[styles.recommendationCard, { backgroundColor: colors.card }]}
              onPress={() => console.log('Recommendation pressed')}
            >
              <View style={styles.recommendationContent}>
                <View style={styles.recommendationLeft}>
                  <View style={styles.newBadge}>
                    <Text style={styles.newBadgeText}>{rec.type}</Text>
                  </View>
                  <Text style={[styles.recommendationTitle, { color: colors.textPrimary }]}>
                    {rec.title}
                  </Text>
                  <Text style={[styles.recommendationDescription, { color: colors.textSecondary }]}>
                    {rec.description}
                  </Text>
                </View>
                <View style={styles.recommendationRight}>
                  <Text style={styles.recommendationIllustration}>{rec.illustration}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default WorkoutsScreen;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#ffffff' 
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  greetingSection: {
    paddingVertical: 16,
  },
  greeting: { 
    fontSize: 24, 
    fontWeight: "700",
    marginBottom: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: "700", 
    marginBottom: 16,
  },
  // Workout Cards
  workoutsList: {
    paddingRight: 16,
  },
  workoutCard: {
    width: 160,
    height: 120,
    marginRight: 16,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  workoutIllustration: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  illustrationEmoji: {
    fontSize: 32,
  },
  workoutDuration: { 
    fontSize: 14, 
    fontWeight: "500",
    textAlign: 'center',
  },
  // Activity Stats
  activityStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statLabel: { 
    fontSize: 12, 
    fontWeight: "500",
    marginBottom: 4,
    textAlign: 'center',
  },
  statValue: { 
    fontSize: 20, 
    fontWeight: "700",
    textAlign: 'center',
  },
  // Recommendations
  recommendationCard: {
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recommendationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recommendationLeft: {
    flex: 1,
  },
  newBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  recommendationDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  recommendationRight: {
    marginLeft: 16,
  },
  recommendationIllustration: {
    fontSize: 32,
  },
});

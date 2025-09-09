import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

type Workout = {
  id: string;
  title: string;
  duration: string;
  calories: number;
  exercises: number;
  level: "Beginner" | "Advanced";
  category: "Strength" | "Cardio" | "Yoga";
  iconName: string; // icon name for vector icon
};

const categories = ["All", "Strength", "Cardio", "Yoga"];

const workouts: Workout[] = [
  // Strength
  {
    id: "1",
    title: "Full Body Strength",
    duration: "40 min",
    calories: 350,
    exercises: 10,
    level: "Beginner",
    category: "Strength",
    iconName: "dumbbell",
  },
  {
    id: "2",
    title: "HIIT Circuit",
    duration: "35 min",
    calories: 400,
    exercises: 8,
    level: "Advanced",
    category: "Strength",
    iconName: "run-fast",
  },
  // Cardio
  {
    id: "3",
    title: "Morning Cardio Blast",
    duration: "30 min",
    calories: 280,
    exercises: 8,
    level: "Beginner",
    category: "Cardio",
    iconName: "bike",
  },
  {
    id: "4",
    title: "Running Intervals",
    duration: "35 min",
    calories: 450,
    exercises: 6,
    level: "Advanced",
    category: "Cardio",
    iconName: "run",
  },
  // Yoga
  {
    id: "5",
    title: "Yoga Flow",
    duration: "30 min",
    calories: 180,
    exercises: 7,
    level: "Beginner",
    category: "Yoga",
    iconName: "meditation",
  },
  {
    id: "6",
    title: "Power Vinyasa",
    duration: "40 min",
    calories: 220,
    exercises: 8,
    level: "Advanced",
    category: "Yoga",
    iconName: "yoga",
  },
];

export default function ChooseWorkoutScreen({ navigation }: any) {
  const [selectedCategory, setSelectedCategory] = useState("Cardio");

  const filteredWorkouts =
    selectedCategory === "All"
      ? workouts
      : workouts.filter((w) => w.category === selectedCategory);

  const renderWorkout = ({ item }: { item: Workout }) => (
    <View style={styles.card}>
      {/* Level Badge */}
      <View
        style={[
          styles.levelTag,
          item.level === "Beginner" ? styles.beginner : styles.advanced,
        ]}
      >
        <Text style={styles.levelText}>{item.level}</Text>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.iconContainer}>
          <Icon name={item.iconName} size={60} color="#0f9d8a" />
        </View>

        <View style={styles.info}>
          <Text style={styles.title}>{item.title}</Text>
          <View style={styles.detailsRow}>
            <View style={styles.detailCol}>
              <Text style={styles.detailLabel}>Duration</Text>
              <Text style={styles.detailValue}>{item.duration}</Text>
            </View>
            <View style={styles.detailCol}>
              <Text style={styles.detailLabel}>Calories</Text>
              <Text style={styles.detailValue}>{item.calories}</Text>
            </View>
            <View style={styles.detailCol}>
              <Text style={styles.detailLabel}>Exercises</Text>
              <Text style={styles.detailValue}>{item.exercises}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => { 
                navigation.navigate("StartWorkoutScreen", { workout: item });
           }} style={styles.button}>
            <Text style={styles.buttonText}>Start Workout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Workouts</Text>
      <Text style={styles.subHeading}>Choose your perfect workout</Text>

      <View style={styles.categoryRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.category,
                selectedCategory === cat && styles.categoryActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredWorkouts}
        keyExtractor={(item) => item.id}
        renderItem={renderWorkout}
        contentContainerStyle={{ paddingBottom: 84 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    paddingTop: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 2,
  },
  subHeading: {
    fontSize: 14,
    color: "#888",
    marginBottom: 10,
  },
  categoryRow: {
    marginBottom: 18,
  },
  categoryList: {
    flexDirection: "row",
    alignItems: "center",
  },
  category: {
    height: 36,
    minWidth: 80,
    paddingHorizontal: 18,
    borderRadius: 18,
    backgroundColor: "#f2f2f2",
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryActive: {
    backgroundColor: "#0f9d8a",
  },
  categoryText: {
    color: "#333",
    fontWeight: "500",
    fontSize: 15,
    letterSpacing: 0.2,
  },
  categoryTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 0,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    position: "relative",
  },
  levelTag: {
    position: "absolute",
    top: 12,
    right: 14,
    zIndex: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    minWidth: 60,
    alignItems: "center",
  },
  beginner: {
    backgroundColor: "#4CAF50",
  },
  advanced: {
    backgroundColor: "#E53935",
  },
  levelText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    paddingTop: 26,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#f3f3f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 18,
  },
  info: {
    flex: 1,
    alignItems: "flex-start",
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
    color: "#222",
    textAlign: "left",
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    width: "100%",
    marginBottom: 10,
  },
  detailCol: {
    alignItems: "flex-start",
    marginRight: 18,
  },
  detailLabel: {
    fontSize: 12,
    color: "#777",
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
  },
  button: {
    marginTop: 8,
    backgroundColor: "#0f9d8a",
    paddingVertical: 8,
    borderRadius: 8,
    paddingHorizontal: 24,
    alignSelf: "flex-start",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});

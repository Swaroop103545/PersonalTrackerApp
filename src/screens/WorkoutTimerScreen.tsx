import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function WorkoutTimerScreen({ route, navigation }: any) {
  const { workout } = route.params || {};
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);

  const exercises =
    workout?.exercises || [
      { name: "Jumping Jacks", duration: 30 },
      { name: "Push-ups", duration: 45 },
      { name: "Plank", duration: 60 },
      { name: "Squats", duration: 40 },
    ];

  useEffect(() => {
    let timer: any;
    if (isRunning) {
      timer = setInterval(() => {
        setSeconds((prev) => {
          if (prev + 1 >= exercises[currentExercise].duration) {
            // Move to next exercise
            if (currentExercise < exercises.length - 1) {
              setCurrentExercise((prevEx) => prevEx + 1);
              return 0; // reset timer
            } else {
              setIsRunning(false);
              return prev + 1; // stop at end
            }
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning, currentExercise]);

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = time % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  if (!workout) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No workout data found</Text>
      </View>
    );
  }

  const isLastExercise = currentExercise === exercises.length - 1;
  const current = exercises[currentExercise];

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.heading}>{workout.title}</Text>
      <Text style={styles.subHeading}>
        {workout.category} • {workout.level}
      </Text>

      {/* Timer */}
      <View style={styles.timerContainer}>
        <Text style={styles.timer}>{formatTime(seconds)}</Text>
        <Text style={styles.durationText}>Target: {current.duration}s</Text>
      </View>

      {/* Exercise Tracking */}
      <View style={styles.exerciseContainer}>
        <Text style={styles.exerciseLabel}>Now Doing</Text>
        <Text style={styles.exerciseName}>{current.name}</Text>
        <Text style={styles.exerciseCount}>
          {currentExercise + 1} / {exercises.length}
        </Text>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          disabled={currentExercise === 0}
          style={[
            styles.controlButton,
            { backgroundColor: currentExercise === 0 ? "#ccc" : "#888" },
          ]}
          onPress={() => {
            if (currentExercise > 0) {
              setCurrentExercise((prev) => prev - 1);
              setSeconds(0);
            }
          }}
        >
          <Text style={styles.controlText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.controlButton,
            { backgroundColor: isRunning ? "#E53935" : "#4CAF50" },
          ]}
          onPress={() => setIsRunning((prev) => !prev)}
        >
          <Text style={styles.controlText}>
            {isRunning ? "Pause" : "Start"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={isLastExercise}
          style={[
            styles.controlButton,
            { backgroundColor: isLastExercise ? "#ccc" : "#0f9d8a" },
          ]}
          onPress={() => {
            if (!isLastExercise) {
              setCurrentExercise((prev) => prev + 1);
              setSeconds(0);
            }
          }}
        >
          <Text style={styles.controlText}>
            {isLastExercise ? "Done" : "Next"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* End Workout */}
      <TouchableOpacity
        style={styles.endButton}
        onPress={() => navigation.navigate("ChooseWorkoutScreen")}
      >
        <Text style={styles.endButtonText}>
          {isLastExercise && !isRunning ? "Finish Workout 🎉" : "End Workout"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  heading: { fontSize: 24, fontWeight: "700", marginBottom: 6 },
  subHeading: { fontSize: 16, color: "#666", marginBottom: 20 },
  timerContainer: { alignItems: "center", marginBottom: 30 },
  timer: { fontSize: 60, fontWeight: "bold", color: "#222" },
  durationText: { fontSize: 16, color: "#666", marginTop: 4 },
  exerciseContainer: { alignItems: "center", marginBottom: 30 },
  exerciseLabel: { fontSize: 14, color: "#777" },
  exerciseName: { fontSize: 22, fontWeight: "700", marginVertical: 6 },
  exerciseCount: { fontSize: 14, color: "#555" },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  controlButton: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  controlText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  endButton: {
    backgroundColor: "#222",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  endButtonText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  errorText: { fontSize: 18, color: "red", textAlign: "center", marginTop: 20 },
});

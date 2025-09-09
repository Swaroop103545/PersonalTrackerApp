import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
  Easing,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";

type WorkoutRouteProp = RouteProp<{ params: { workout: any } }, "params">;

export default function StartWorkoutScreen() {
  const route = useRoute<WorkoutRouteProp>();
  const { workout } = route.params || {};
  const navigation = useNavigation();

  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Animated values
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 700,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsElapsed((sec) => sec + 1);
      }, 1000);

      // Pulse animation for timer
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      pulseAnim.setValue(1); // reset pulse
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const formatTime = () => {
    const mins = Math.floor(secondsElapsed / 60);
    const secs = secondsElapsed % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const onFinish = () => {
    setIsRunning(false);
    Alert.alert(
      "Workout Finished 🎉",
      `Great job completing the ${workout.title}!`,
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  if (!workout) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No workout data found.</Text>
      </View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.card}>
        <Icon
          name={workout.iconName}
          size={100}
          color="#1e88e5"
          style={{ marginBottom: 16 }}
        />
        <Text style={styles.title}>{workout.title}</Text>
        <Text style={styles.level}>{workout.level} Level</Text>

        <View style={styles.detailsRow}>
          <View style={styles.detailCol}>
            <Text style={styles.detailLabel}>⏱ Duration</Text>
            <Text style={styles.detailValue}>{workout.duration}</Text>
          </View>
          <View style={styles.detailCol}>
            <Text style={styles.detailLabel}>🔥 Calories</Text>
            <Text style={styles.detailValue}>{workout.calories}</Text>
          </View>
          <View style={styles.detailCol}>
            <Text style={styles.detailLabel}>🏋️ Exercises</Text>
            <Text style={styles.detailValue}>{workout.exercises}</Text>
          </View>
        </View>

        <Animated.View
          style={[
            styles.timerContainer,
            { transform: [{ scale: pulseAnim }] },
          ]}
        >
          <Text style={styles.timer}>{formatTime()}</Text>
        </Animated.View>

        <View style={styles.buttonsRow}>
          <TouchableOpacity
            style={[styles.controlButton, isRunning && styles.pauseButton]}
            onPress={() => setIsRunning(!isRunning)}
            activeOpacity={0.7}
          >
            <Icon name={isRunning ? "pause" : "play"} size={28} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setSecondsElapsed(0)}
            activeOpacity={0.7}
          >
            <Icon name="restart" size={28} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.finishButton]}
            onPress={onFinish}
            activeOpacity={0.7}
          >
            <Icon name="flag-checkered" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f6fa",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0d47a1",
    marginBottom: 4,
  },
  level: {
    fontSize: 15,
    color: "#43a047",
    fontWeight: "600",
    marginBottom: 20,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 32,
  },
  detailCol: {
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 6,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e88e5",
  },
  timerContainer: {
    marginBottom: 40,
  },
  timer: {
    fontSize: 64,
    color: "#1e88e5",
    fontWeight: "900",
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  controlButton: {
    backgroundColor: "#1e88e5",
    padding: 18,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  pauseButton: {
    backgroundColor: "#c62828",
  },
  finishButton: {
    backgroundColor: "#2e7d32",
  },
  errorText: {
    fontSize: 18,
    color: "red",
    textAlign: "center",
  },
});

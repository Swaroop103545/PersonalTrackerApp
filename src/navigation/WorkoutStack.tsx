
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StartWorkoutScreen, ChooseWorout, WorkoutTimerScreen } from "../screens";

export type DashboardStackParamList = {
  ChooseWorkoutMain: undefined;
  StartWorkoutScreen: { workout: Workout };
  WorkoutTimerScreen: undefined
};

const Stack = createNativeStackNavigator<DashboardStackParamList>();

export default function ChooseWorkoutStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ChooseWorkoutMain" component={ChooseWorout} />
      <Stack.Screen name="StartWorkoutScreen" component={StartWorkoutScreen} />
      <Stack.Screen name="WorkoutTimerScreen" component={WorkoutTimerScreen} />
    </Stack.Navigator>
  );
}

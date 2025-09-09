import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ChooseWorout, ProgressScreen, RiskOMeterScreen, SettingsScreen } from "../screens";
import DashboardStack from "./DashboardStack";
import { CustomBottomTabs } from "../components";
import ChooseWorkoutStack from "./WorkoutStack";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomBottomTabs {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Dashboard" component={DashboardStack} />
      <Tab.Screen name="Progress" component={ProgressScreen} />
      <Tab.Screen name="ChooseWorout" component={ChooseWorkoutStack} />
      <Tab.Screen name="RiskOMeter" component={RiskOMeterScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

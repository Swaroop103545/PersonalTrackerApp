import React, { useRef } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import CustomBottomSheet from "../components/CustomBottomSheet";
import RBSheet from "react-native-raw-bottom-sheet";

const { width } = Dimensions.get("window");

const ICONS: Record<string, string> = {
  Dashboard: "home",
  Progress: "chart-line",
  RiskOMeter: "shield-check",
  Settings: "cog",
};

export default function CustomBottomTabs({ state, descriptors, navigation }: BottomTabBarProps) {
  const fabScale = useRef(new Animated.Value(1)).current;
  const sheetTranslateY = useRef(new Animated.Value(100)).current;
  const refRBSheet = useRef<RBSheet>(null);

  const handleFabPressIn = () => {
    Animated.spring(fabScale, { toValue: 0.9, useNativeDriver: true }).start();
    Animated.spring(sheetTranslateY, { toValue: 0, damping: 15, stiffness: 150, mass: 0.5, useNativeDriver: true }).start();
    refRBSheet.current?.open();
  };

  const handleFabPressOut = () => {
    Animated.spring(fabScale, { toValue: 1, friction: 3, tension: 120, useNativeDriver: true }).start();
  };

  return (
    <>
      {/* Bottom Tab Wrapper */}
      <View style={styles.wrapper}>
        {/* Tab Bar */}
        <View style={styles.tabBar}>
          {state.routes.map((route, index) => {
            if (route.name === "AddWorkout") return null;

            const { options } = descriptors[route.key];
            const label = options.tabBarLabel ?? options.title ?? route.name;
            const isFocused = state.index === index;

            const scaleAnim = useRef(new Animated.Value(isFocused ? 1.2 : 1)).current;
            Animated.spring(scaleAnim, { toValue: isFocused ? 1.2 : 1, useNativeDriver: true }).start();

            return (
              <TouchableOpacity
                key={route.key}
                onPress={() => !isFocused && navigation.navigate(route.name)}
                style={styles.tabItem}
                activeOpacity={0.8}
              >
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                  <Icon name={ICONS[route.name]} size={26} color={isFocused ? "#2BB673" : "#999"} />
                </Animated.View>
                <Text style={[styles.label, isFocused && styles.labelFocused]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Floating Action Button */}
        {/* <Animated.View style={[styles.fabContainer, { transform: [{ scale: fabScale }] }]}>
          <TouchableOpacity activeOpacity={1} onPressIn={handleFabPressIn} onPressOut={handleFabPressOut}>
            <View style={styles.fabButton}>
              <Icon name="plus" size={32} color="#fff" />
            </View>
          </TouchableOpacity>
        </Animated.View> */}
      </View>

      {/* BottomSheet */}
      <Animated.View style={{ transform: [{ translateY: sheetTranslateY }] }}>
        <CustomBottomSheet refRBSheet={refRBSheet} />
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: "absolute", bottom: 0, width, alignItems: "center" },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: -3 },
    shadowRadius: 10,
    elevation: 10,
  },
  tabItem: { flex: 1, alignItems: "center", paddingVertical: 6 },
  label: { fontSize: 12, color: "#999", marginTop: 4 },
  labelFocused: { color: "#2BB673", fontWeight: "700" },
  fabContainer: { position: "absolute", bottom: 30, alignSelf: "center" },
  fabButton: {
    backgroundColor: "#2BB673",
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
  },
});

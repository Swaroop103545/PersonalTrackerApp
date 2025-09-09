import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal,
  Animated,
} from "react-native";
import { InputField, Button } from "../components";
import { Colors } from "../utils/colors";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { AboutYouSchema } from "../utils/validations";
import { useFormik } from "formik";
import { useThemeContext } from "../context/ThemeContext";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/slices/userSlice";

const OnboardingScreen = ({ navigation }: any) => {
  const { colors } = useThemeContext();
  const [showSuccess, setShowSuccess] = useState(false);
  const dispatch = useDispatch()

  // Animation refs
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  const triggerSuccessModal = () => {
    setShowSuccess(true);

    // animate modal
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 1,
        bounciness: 12,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();

    // redirect after 2s
    setTimeout(() => {
      setShowSuccess(false);
      navigation.reset({
        index: 0,
        routes: [{ name: "MainTabs" }],
      });
    }, 2000);
  };

  const formik = useFormik({
    initialValues: { name: "", age: "", phone: "", height: "", weight: "" },
    validationSchema: AboutYouSchema,
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: (values) => {
      dispatch(setUser({ ...values, isOnboarded: true }));
      triggerSuccessModal();
      navigation.replace("MainTabs");
    },
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Tell us about yourself</Text>
          <Text style={styles.subtitle}>
            We’ll use this info to personalize your experience.
          </Text>
        </View>

        {/* Inputs */}
        <InputField
          placeholder="Enter your full name"
          value={formik.values.name}
          onChangeText={formik.handleChange("name")}
          onBlur={formik.handleBlur("name")}
          right={
            <MaterialCommunityIcons
              name="account"
              size={20}
              color={colors.secondaryText}
            />
          }
          label="Full Name"
          error={
            formik.touched.name && formik.errors.name
              ? formik.errors.name
              : undefined
          }
        />

        <InputField
          placeholder="Enter your age"
          value={formik.values.age}
          onChangeText={formik.handleChange("age")}
          onBlur={formik.handleBlur("age")}
          right={
            <MaterialCommunityIcons
              name="calendar-account"
              size={20}
              color={colors.secondaryText}
            />
          }
          label="Age"
          keyboardType="numeric"
          error={
            formik.touched.age && formik.errors.age
              ? formik.errors.age
              : undefined
          }
        />

        <InputField
          placeholder="Enter your phone number"
          value={formik.values.phone}
          onChangeText={formik.handleChange("phone")}
          onBlur={formik.handleBlur("phone")}
          right={
            <MaterialCommunityIcons
              name="phone"
              size={20}
              color={colors.secondaryText}
            />
          }
          label="Phone Number"
          keyboardType="phone-pad"
          error={
            formik.touched.phone && formik.errors.phone
              ? formik.errors.phone
              : undefined
          }
        />

        <InputField
          placeholder="Enter your height (cm)"
          value={formik.values.height}
          onChangeText={formik.handleChange("height")}
          onBlur={formik.handleBlur("height")}
          right={
            <MaterialCommunityIcons
              name="human-male-height"
              size={20}
              color={colors.secondaryText}
            />
          }
          label="Height (optional)"
          keyboardType="numeric"
          error={
            formik.touched.height && formik.errors.height
              ? formik.errors.height
              : undefined
          }
        />

        <InputField
          placeholder="Enter your weight (kg)"
          value={formik.values.weight}
          onChangeText={formik.handleChange("weight")}
          onBlur={formik.handleBlur("weight")}
          right={
            <MaterialCommunityIcons
              name="weight-kilogram"
              size={20}
              color={colors.secondaryText}
            />
          }
          label="Weight (optional)"
          keyboardType="numeric"
          error={
            formik.touched.weight && formik.errors.weight
              ? formik.errors.weight
              : undefined
          }
        />
      </ScrollView>

      {/* Sticky footer button */}
      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={formik.handleSubmit}
          disabled={formik.isSubmitting}
        />
      </View>

      {/* Success Modal */}
      {/* Success Modal */}
      <Modal transparent visible={showSuccess} animationType="fade">
        <View style={styles.modalBackdrop}>
          <Animated.View
            style={[
              styles.modalContent,
              {
                transform: [{ scale: scaleAnim }],
                opacity: opacityAnim,
              },
            ]}
          >
            <MaterialCommunityIcons
              name="check-circle"
              size={72}
              color={Colors.success}
            />
            <Text style={styles.successTitle}>Account Created!</Text>
            <Text style={styles.successMessage}>
              Welcome aboard 👋 Your fitness journey starts now.
              Let’s work together to build a stronger, healthier you!
            </Text>
          </Animated.View>
        </View>
      </Modal>

    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 20, paddingBottom: 120 },
  header: { marginBottom: 24 },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.primaryText,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.secondaryText,
    lineHeight: 20,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderColor: Colors.subtle,
    backgroundColor: Colors.background,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: 300,
    padding: 20,
    borderRadius: 16,
    backgroundColor: "white",
    alignItems: "center",
    elevation: 5,
  },
  successText: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: "600",
    color: Colors.primaryText,
  },
  successTitle: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: "700",
    color: Colors.primaryText,
    textAlign: "center",
  },
  successMessage: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.secondaryText,
    textAlign: "center",
    lineHeight: 20,
  },

});

export default OnboardingScreen;

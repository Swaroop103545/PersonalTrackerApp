import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { InputField, Button } from "../components"
import { Colors } from "../utils/colors";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { AboutYouSchema } from "../utils/validations";
import { useFormik } from "formik";
import { useThemeContext } from "../context/ThemeContext";

const AboutYouScreen = ({ navigation }: any) => {
  const { colors } = useThemeContext();

  const formik = useFormik({
    initialValues: { name: "", age: "", phone: "" },
    validationSchema: AboutYouSchema,
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: (values) => {
      navigation.navigate("Dashboard", { user: values });
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>About You</Text>

      <InputField
        placeholder="Enter your full name"
        value={formik.values.name}
        onChangeText={formik.handleChange("name")}
        onBlur={formik.handleBlur("name")}
        right={<MaterialCommunityIcons name="account" size={20} color={colors.secondaryText} />}
        label="Full Name"
        error={formik.touched.name && formik.errors.name ? formik.errors.name : undefined}
      />

      <InputField
        placeholder="Enter your age"
        value={formik.values.age}
        onChangeText={formik.handleChange("age")}
        onBlur={formik.handleBlur("age")}
        right={<MaterialCommunityIcons name="calendar-account" size={20} color={colors.secondaryText} />}
        label="Age"
        keyboardType="numeric"
        error={formik.touched.age && formik.errors.age ? formik.errors.age : undefined}
      />

      <InputField
        placeholder="Enter your phone number"
        value={formik.values.phone}
        onChangeText={formik.handleChange("phone")}
        onBlur={formik.handleBlur("phone")}
        right={<MaterialCommunityIcons name="phone" size={20} color={colors.secondaryText} />}
        label="Phone Number"
        keyboardType="phone-pad"
        error={formik.touched.phone && formik.errors.phone ? formik.errors.phone : undefined}
      />

      <Button
        title="Continue"
        onPress={formik.handleSubmit}
        disabled={formik.isSubmitting}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: Colors.background },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
});

export default AboutYouScreen;

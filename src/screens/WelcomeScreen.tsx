import { View, Image, StyleSheet, Dimensions, Text } from "react-native";
import React from "react";
import colors from "../theme/colors";
import { CustomButton } from "../components";
import typography from "../theme/typography";
import globalStyles from "../utils/commonStyles";

const { width, height } = Dimensions.get("window");

const WelcomeScreen = () => {
  const logo = require("../assets/smartspendlogo.png");

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} resizeMode="contain" />

      <CustomButton
        title="Sign up with Email"
        icon="email-outline"
        iconColor={colors.background}
        iconSize={20}
        iconStyles={{ marginHorizontal: 8 }}
        customTextStyles={typography.h3}
        customStyles={styles.buttonPrimary}
      />
      <CustomButton
        title="Continue with Google"
        icon="google"
        iconColor={colors.background}
        iconSize={20}
        iconStyles={{ marginHorizontal: 8 }}
        customTextStyles={typography.h3}
        customStyles={styles.buttonSecondary}
      />
      <CustomButton
        title="Continue with Apple"
        icon="apple"
        iconColor={colors.background}
        iconSize={20}
        iconStyles={{ marginHorizontal: 8 }}
        customTextStyles={typography.h3}
        customStyles={styles.buttonSecondary}
      />

      <View style={styles.footerRow}>
        <Text style={[typography.small, styles.loginText]}>
          Already have an account?
        </Text>
        <Text style={[typography.small, styles.loginLink]}>Login</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.appBackground,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  logo: {
    width: width,
    height: height * 0.2,
  },
  buttonPrimary: {
    paddingVertical: 14,
    backgroundColor: colors.primary,
    marginVertical: 8,
    width: width * 0.9,
    borderRadius: 12,
  },
  buttonSecondary: {
    paddingVertical: 14,
    backgroundColor: colors.disabled,
    marginVertical: 8,
    width: width * 0.9,
    borderRadius: 12,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  loginText: {
    color: colors.textSecondary,
    marginRight: 4,
  },
  loginLink: {
    color: colors.primary,
    fontWeight: "600",
  },
});

export default WelcomeScreen;

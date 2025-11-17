import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import colors from '../../theme/colors';
import { apple, fingerPrint, google, logo } from '../../assets/icons';
import CustomButton from '../../components/CustomButton';
import { typeScale } from '../../theme/typography';

const { width, height } = Dimensions.get('window');

// scale helper functions
const wp = (percentage: number) => (width * percentage) / 100;
const hp = (percentage: number) => (height * percentage) / 100;

const loginText = 'Already have an account? Login';

const WelcomeScreen = () => {
  const keyword = 'Log In';
  const parts = loginText.replace('Login', '').trim(); // "Already have an account?"

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <Image source={logo} style={styles.logo} resizeMode="contain" />

      {/* Buttons */}
      <View style={styles.buttonGroup}>
        <CustomButton title="Sign up with Email" iconName="mail" />

        <CustomButton
          title="Sign up with Google"
          iconImage={google}
          iconPosition="left"
          containerStyles={styles.socialBtn}
        />

        <CustomButton
          title="Sign up with Apple"
          iconImage={apple}
          iconPosition="left"
          containerStyles={styles.socialBtn}
        />
      </View>

      {/* Login text */}
      <Text style={[typeScale.hyperText, styles.loginText]}>
        {parts}{' '}
        <Text style={styles.loginKeyword} onPress={() => console.log('Login pressed')}>
          {keyword}
        </Text>
      </Text>

      {/* Secure login toggle */}
      <CustomButton
        title="Secure Login"
        iconImage={fingerPrint}
        iconPosition="left"
        containerStyles={styles.secureBtn}
      />

      {/* Continue as Guest */}
      <TouchableOpacity>
        <Text style={[typeScale.hyperText, styles.guestText]}>Continue as Guest</Text>
      </TouchableOpacity>

      {/* Footer */}
      <Text style={[typeScale.hyperText, styles.footer]}>
        By continuing, you agree to our Terms of Service and Privacy Policy
      </Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.colors.background.default,
    paddingHorizontal: wp(5), // 5% of screen width
    justifyContent: 'center',
  },
  logo: {
    alignSelf: 'center',
    marginBottom: hp(5), // 5% of screen height
    width: wp(60),       // 60% of screen width
    height: hp(8),       // 8% of screen height
    marginTop: hp(12),   // 12% of screen height
  },
  buttonGroup: {
    gap: hp(1.5), // proportional gap
  },
  socialBtn: {
    backgroundColor: colors.colors.background.card,
  },
  loginText: {
    alignSelf: 'center',
    marginVertical: hp(2),
  },
  loginKeyword: {
    color: colors.colors.text.success,
    fontWeight: '600',
  },
  secureBtn: {
    backgroundColor: colors.colors.background.card,
    marginVertical: hp(2.5),
  },
  guestText: {
    alignSelf: 'center',
    marginBottom: hp(2),
    color: colors.colors.text.secondary,
  },
  footer: {
    textAlign: 'center',
    fontSize: wp(3.5),
    lineHeight: hp(2.2),
    color: colors.colors.text.secondary,
    marginHorizontal: wp(5),
    marginTop: 'auto',
    marginBottom: hp(2.5),
  },
});

export default WelcomeScreen;

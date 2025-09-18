import React from 'react';
import { View, Text, TextStyle, ViewStyle, Image, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import typography from '../theme/typography';
import globalStyles from '../utils/commonStyles';
import colors from '../theme/colors';

interface HeaderProps {
  title?: string;
  greeting?: boolean;
  customStyles?: ViewStyle;
  customTextStyles?: TextStyle;
  iconColor?: string;
  iconSize?: number;
  iconStyles?: ViewStyle;
  backArrow?: boolean;
  profileImage?: string; // ✅ changed to string so we can pass image url
  notification?: boolean;
  onPress?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  title,
  greeting,
  customStyles,
  customTextStyles,
  iconColor = colors.text,
  iconSize = 24,
  iconStyles,
  backArrow,
  profileImage,
  notification,
  onPress,
}) => {
  return (
    <View
      style={[
        globalStyles.fdRow,
        styles.container,
        customStyles,
      ]}
    >
      {/* Left section: back arrow OR profile */}
      {backArrow && (
        <Icon
          name="keyboard-backspace"
          size={iconSize}
          color={iconColor}
          style={iconStyles}
          onPress={onPress}
        />
      )}

      {/* Middle section: greeting + title */}
      <View style={styles.textContainer}>
        {greeting && (
          <Text style={[styles.greeting, typography.small]}>
            Welcome,
          </Text>
        )}
        {title && (
          <Text style={[styles.title, customTextStyles]}>
            {title}
          </Text>
        )}
      </View>

      {/* Right section: notification */}
      {notification ? (
        <Icon name="bell-outline" size={26} color={colors.primaryDark} />
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
  },
  profileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  placeholder: {
    width: 24,
  },
  textContainer: {
    // alignItems: 'center',
  },
  greeting: {
    fontSize: 14,
    fontWeight: '300',
    color: colors.appBackground,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.appBackground,
  },
});

export default Header;

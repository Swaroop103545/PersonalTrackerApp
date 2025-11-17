import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextStyle, ViewStyle, Image, ImageSourcePropType } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import colors from '../theme/colors';

interface ButtonProps {
  title: string;
  variant?: 'primary' | 'secondary';
  textStyles?: TextStyle;
  containerStyles?: ViewStyle;
  iconName?: string; // Feather icon name
  iconImage?: ImageSourcePropType; // Image icon
  iconPosition?: 'left' | 'right';
  iconSize?: number;
  iconColor?: string;
  onPress?: () => void;
}

const CustomButton: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  textStyles,
  containerStyles,
  iconName,
  iconImage,
  iconPosition = 'left',
  iconSize = 18,
  iconColor = colors.colors.common.white,
  onPress,
}) => {
  const containerVariantStyle: ViewStyle =
    variant === 'primary'
      ? { backgroundColor: colors.colors.text.success }
      : { backgroundColor: colors.colors.text.secondary };

  const renderIcon = () => {
    if (iconName) return <Icon name={iconName} size={iconSize} color={iconColor} style={iconPosition === 'left' ? styles.iconLeft : styles.iconRight} />;
    if (iconImage) return <Image source={iconImage} style={iconPosition === 'left' ? styles.iconLeft : styles.iconRightImage} />;
    return null;
  };

  return (
    <TouchableOpacity
      style={[styles.container, containerVariantStyle, containerStyles]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {iconPosition === 'left' && renderIcon()}
      <Text style={[styles.title, textStyles]}>{title}</Text>
      {iconPosition === 'right' && renderIcon()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  title: {
    color: colors.colors.common.white,
    fontSize: 16,
    fontWeight: '600',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
  iconRightImage: {
    width: 24,
    height: 24,
    marginLeft: 8,
    resizeMode: 'contain',
  },
});

export default CustomButton;

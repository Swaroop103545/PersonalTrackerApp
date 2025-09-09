import {
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  StyleSheet,
  Dimensions,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import colors from '../theme/colors';

interface Props {
  title: string;
  icon?: any;
  customStyles?: ViewStyle;
  customTextStyles?: TextStyle;
  iconColor?: string;
  iconSize?: number;
  iconStyles?: any;
  titntColor?: string;
  type?: string;
  onPress?: () => void;
}

const {width} = Dimensions.get('window')

const CustomButton = ({
  title,
  icon,
  customStyles,
  customTextStyles,
  iconColor,
  iconSize,
  titntColor,
  iconStyles,
  type,
  onPress,
}: Props) => {
  return (
    <>
      <TouchableOpacity
        style={{ ...styles.button, ...customStyles }}
        onPress={onPress}
        activeOpacity={0.8}
        disabled={false}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <Icon
            name={icon}
            size={iconSize}
            color={titntColor}
            style={iconStyles}
          />
          <Text style={{ ...styles.buttonText, ...customTextStyles }}>{title}</Text>
        </View>
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    padding: 10,
    width: width * 0.8,
    borderRadius: 5,
  },
  buttonText: {
    color: colors.cardBackground,
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default CustomButton;

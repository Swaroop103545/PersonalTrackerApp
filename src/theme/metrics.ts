import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const metrics = {
  screenWidth: width,
  screenHeight: height,
  isSmallDevice: width < 360,
  spacing: (n: number) => 4 * n,
  radius: {
    s: 6,
    m: 12,
    l: 20,
    pill: 999,
  },
  hitSlop: { top: 8, bottom: 8, left: 8, right: 8 },
  platform: Platform.OS,
};



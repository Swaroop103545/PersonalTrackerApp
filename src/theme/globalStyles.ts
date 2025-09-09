import { StyleSheet } from 'react-native';
import { typeScale } from './typography';
import { metrics } from './metrics';

export const globalStyles = StyleSheet.create({
  screen: {
    padding: metrics.spacing(4),
  },
  h1: typeScale.h1,
  h2: typeScale.h2,
  h3: typeScale.h3,
});



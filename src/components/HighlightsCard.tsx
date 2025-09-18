import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import globalStyles from '../utils/commonStyles';
import colors from '../theme/colors';
import typography from '../theme/typography';

interface HighlightsCardProps {
  title?: string;
  subtitle?: string;
  amount?: number | string;
}

const HighlightsCard: React.FC<HighlightsCardProps> = ({
  title = 'Monthly Comparison',
  subtitle = 'Expenses vs Last Month',
  amount = 100,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const animatedValue = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current; // for bounce
  const [displayAmount, setDisplayAmount] = useState(0);

  // Ensure amount is a valid number
  const numericAmount = Number(amount) || 0;
  const isPositive = numericAmount >= 0;

  useEffect(() => {
    // Fade-in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    // Count-up animation
    Animated.timing(animatedValue, {
      toValue: numericAmount,
      duration: 800,
      useNativeDriver: false,
    }).start();

    // Listen for count-up changes
    const listener = animatedValue.addListener(({ value }) => {
      setDisplayAmount(value);

      // Trigger a quick scale bounce
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
    });

    return () => {
      animatedValue.removeAllListeners();
    };
  }, [numericAmount]);

  const formattedAmount = `${isPositive ? '+' : '-'} ₹${Math.abs(displayAmount)
    .toFixed(2)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

  return (
    <Animated.View style={[globalStyles.fdRow, styles.card, { opacity: fadeAnim }]}>
      <View style={styles.iconContainer}>
        <Icon name="calendar-month" size={20} color={colors.primary} />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <Animated.View
        style={[
          styles.amountContainer,
          { backgroundColor: isPositive ? colors.success : colors.error, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Text style={styles.amount}>{formattedAmount}</Text>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.darkCardBackground,
    margin: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  iconContainer: {
    backgroundColor: colors.background,
    padding: 8,
    borderRadius: 8,
  },
  textContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  title: {
    color: colors.background,
    ...typography.h5,
    marginBottom: 4,
  },
  subtitle: {
    color: colors.background,
    ...typography.body,
  },
  amountContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  amount: {
    color: colors.background,
    ...typography.h4,
  },
});

export default HighlightsCard;

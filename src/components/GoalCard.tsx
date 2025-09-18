import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface GoalCardProps {
  title: string;
  spent: number;
  budget: number;
  iconName?: string;
  goalCard?: boolean;
}

const GoalCard: React.FC<GoalCardProps> = ({
  title,
  spent,
  budget,
  iconName,
  goalCard = false,
}) => {
  const progress = Math.min(spent / budget, 1);
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: progress,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const widthInterpolated = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const s = styles(goalCard);

  const ProgressBar = () => (
    <View style={s.progressBackground}>
      <Animated.View style={[s.progressFill, { width: widthInterpolated }]} />
    </View>
  );

  if (goalCard) {
    return (
      <View style={s.card}>
        <Text style={s.title}>Monthly Budget</Text>

        <View style={s.rowBetween}>
          <Text style={s.title}>${budget.toLocaleString()}</Text>
          <Text style={s.percentage}>${budget.toLocaleString()}</Text>
        </View>

        <ProgressBar />
      </View>
    );
  }

  return (
    <View style={s.card}>
      <View style={s.header}>
        <View style={s.titleRow}>
          {iconName && (
            <Icon name={iconName} size={20} color="#fff" style={s.icon} />
          )}
          <Text style={s.title}>{title}</Text>
        </View>
        <Text style={s.percentage}>{Math.round(progress * 100)}%</Text>
      </View>

      <ProgressBar />

      <Text style={s.amounts}>
        ${spent.toLocaleString()} / ${budget.toLocaleString()}
      </Text>
    </View>
  );
};

const styles = (goalCard?: boolean) =>
  StyleSheet.create({
    card: {
      backgroundColor: '#111827',
      borderRadius: 12,
      padding: 16,
      marginVertical: 6,
      marginHorizontal: 12,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: 8,
    },
    icon: {
      marginRight: 8,
    },
    title: {
      color: '#fff',
      fontSize: goalCard ? 20 : 16,
      fontWeight: goalCard ? '700' : '600',
    },
    percentage: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '600',
    },
    progressBackground: {
      height: 8,
      backgroundColor: '#1f2937',
      borderRadius: 8,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      backgroundColor: '#22c55e',
    },
    amounts: {
      color: '#9CA3AF',
      fontSize: 13,
      marginTop: 6,
      textAlign: 'right',
    },
  });

export default GoalCard;

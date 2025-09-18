import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import colors from '../theme/colors';
import typography from '../theme/typography';
import globalStyles from '../utils/commonStyles';

const BalanceCard = () => {
  return (
    <View style={styles.card}>
      {/* Top Row */}
      <View style={styles.topRow}>
        <Text style={[typography.small, { color: colors.darkTextSecondary }]}>
          Total Balance
        </Text>
        <Icon name="dots-horizontal" size={20} color={colors.darkTextSecondary} />
      </View>

      {/* Balance Row */}
      <View style={styles.balanceRow}>
        <Text style={[typography.h1, { color: colors.darkTextPrimary }]}>
          ₹12,345.67
        </Text>
      </View>

      {/* Income / Expenses */}
      <View style={styles.bottomRow}>
        {/* Income */}
        <View style={styles.item}>
          <View style={styles.labelRow}>
            <Icon name="arrow-up" size={16} color={colors.success} />
            <Text style={[typography.small, { color: colors.darkTextSecondary, marginLeft: 4 }]}>
              Income
            </Text>
          </View>
          <Text style={styles.amount}>₹5,678.90</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Expenses */}
        <View style={styles.item}>
          <View style={styles.labelRow}>
            <Icon name="arrow-down" size={16} color={colors.error} />
            <Text style={[typography.small, { color: colors.darkTextSecondary, marginLeft: 4 }]}>
              Expenses
            </Text>
          </View>
          <Text style={styles.amount}>₹3,456.78</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.darkCardBackground,
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceRow: {
    marginVertical: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    alignSelf: 'flex-start'
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  amount: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkTextPrimary,
  },
  divider: {
    width: 1,
    backgroundColor: colors.darkTextSecondary,
    opacity: 0.2,
    marginHorizontal: 16,
  },
});

export default BalanceCard;

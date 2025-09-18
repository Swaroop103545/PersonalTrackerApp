import React, { useState } from 'react';
import { View, Text, Dimensions, StyleSheet, ScrollView } from 'react-native';
import { Card, CustomButton, Header, HighlightsCard, WeeklySpendingChart } from '../components';
import colors from '../theme/colors';
import globalStyles from '../utils/commonStyles';
import { weeklyData, days } from '../theme/constants';

const { width } = Dimensions.get('window');

const DashboardScreen = () => {
  const [active, setActive] = useState(true);

  const getButtonStyle = (isActive: boolean) => ({
    ...styles.button,
    backgroundColor: isActive ? colors.seaGreen : colors.darkBackground,
  });

  return (
    <ScrollView style={styles.container}>
      <Header title="Swaroop Prataparao" greeting notification />

      <Card />

      <View style={[globalStyles.fdRow, styles.buttonRow]}>
        <CustomButton
          title="Add Expense"
          customStyles={getButtonStyle(active)}
          icon="plus"
          iconSize={20}
          iconStyles={{ marginRight: 4, color: colors.background }}
          onPress={() => setActive(true)}
        />
        <CustomButton
          title="Add Income"
          customStyles={getButtonStyle(!active)}
          icon="plus"
          iconSize={20}
          iconStyles={{ marginRight: 4, color: colors.background }}
          onPress={() => setActive(false)}
        />
      </View>

      <Text style={styles.highlightsTitle}>Highlights</Text>
      <HighlightsCard />
      <Text style={styles.highlightsTitle}>Weekly Trend</Text>
      <WeeklySpendingChart totalSpent={2345} data={weeklyData} labels={days} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  buttonRow: {
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    marginVertical: 16,
  },
  button: {
    width: width * 0.4,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightsTitle: {
    marginHorizontal: 16,
    marginTop: 8,
    color: colors.appBackground,
    fontWeight: '600',
    fontSize: 18,
  },
});

export default DashboardScreen;

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';
import { Colors } from '../utils/colors';

const ICONS: Record<string, string> = {
  Dashboard: '🏠',
  Progress: '📊',
  'Risk-o-meter': '🤍',
  Settings: '⚙️',
};


export default function BottomTabBar({ state, descriptors, navigation }: any) {
  const { colors } = useThemeContext();
  return (
    <View style={[styles.row, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
      {state.routes.map((route: any, idx: number) => {
        const label = route.name;
        const focused = state.index === idx;
        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.tab}
          >
            <Text style={[styles.icon, { color: focused ? colors.textPrimary : '#8a8f82' }]}>{ICONS[label] || '•'}</Text>
            <Text style={[styles.txt, { color: focused ? colors.textPrimary : '#8a8f82' }]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}


const styles = StyleSheet.create({
  row: { flexDirection: 'row', paddingVertical: 6, backgroundColor: '#1b251b', justifyContent: 'space-around', borderTopWidth: 1, borderTopColor: '#233025' },
  tab: { padding: 6, alignItems: 'center' },
  icon: { fontSize: 16, color: '#8a8f82' },
  iconActive: { color: '#ffffff' },
  txt: { color: '#8a8f82', fontSize: 12, marginTop: 2 },
  focused: { color: '#ffffff', fontWeight: '700' },
});
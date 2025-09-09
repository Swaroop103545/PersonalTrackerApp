import React from 'react';
import { View, Text, StyleSheet, FlatList, Switch } from 'react-native';
import { Header } from '../components';
import { useThemeContext } from '../context/ThemeContext';

type Item = { id: string; title: string; subtitle: string; section?: string };

const DATA: Item[] = [
  { id: 'pi', title: 'Personal Information', subtitle: 'Update your personal information', section: 'Profile' },
  { id: 'as', title: 'Account Settings', subtitle: 'Manage your account settings', section: 'Profile' },
  { id: 'nt', title: 'Notifications', subtitle: 'Customize app notifications', section: 'App Preferences' },
  { id: 'um', title: 'Units of Measurement', subtitle: 'Change units of measurement', section: 'App Preferences' },
  { id: 'toggle-dark', title: 'Dark Mode', subtitle: 'Enable dark theme globally', section: 'App Preferences' },
  { id: 'de', title: 'Data Export', subtitle: 'Export your fitness data', section: 'Data Management' },
  { id: 'ps', title: 'Privacy Settings', subtitle: 'Manage privacy settings', section: 'Data Management' },
  { id: 'cc', title: 'Clear Cache', subtitle: 'Clear app cache', section: 'Data Management' },
];

export default function SettingsScreen() {
  const { isDarkMode, toggleDarkMode, colors } = useThemeContext();
  const renderItem = ({ item, index }: { item: Item; index: number }) => {
    const showSection = index === 0 || DATA[index - 1].section !== item.section;

    return (
      <View>
        {showSection && <Text style={styles.section}>{item.section}</Text>}
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </View>
          {item.id === 'toggle-dark' ? (
            <Switch value={isDarkMode} onValueChange={toggleDarkMode} />
          ) : null}
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="Settings" />
      <FlatList
        contentContainerStyle={[styles.container]}
        data={DATA}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={[styles.sep, { backgroundColor: colors.border }]} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    fontSize: 20,
    fontWeight: '800',
    marginTop: 18,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    color: '#6b6b6b',
    marginTop: 4,
  },
  sep: {
    height: 1,
    backgroundColor: '#eee',
  },
});



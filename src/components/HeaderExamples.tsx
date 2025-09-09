import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';
import Header from './Header';

/**
 * Header Examples - Demonstrates different ways to use the enhanced Header component
 * This file shows various configurations for different screen types
 */

export default function HeaderExamples() {
  const { colors } = useThemeContext();
  const [searchValue, setSearchValue] = useState('');

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Header Component Examples</Text>
      
      {/* Example 1: Basic Header with Title */}
      <View style={styles.example}>
        <Text style={[styles.exampleTitle, { color: colors.textPrimary }]}>1. Basic Header</Text>
        <Header 
          title="Settings" 
          showBackButton={true}
          onBackPress={() => console.log('Back pressed')}
        />
      </View>

      {/* Example 2: Dashboard Header with User Info and Streak */}
      <View style={styles.example}>
        <Text style={[styles.exampleTitle, { color: colors.textPrimary }]}>2. Dashboard Header</Text>
        <Header 
          variant="dashboard"
          showUserInfo={true}
          showStreak={true}
          showNotifications={true}
          onProfilePress={() => console.log('Profile pressed')}
          onNotificationPress={() => console.log('Notifications pressed')}
        />
      </View>

      {/* Example 3: Header with Search */}
      <View style={styles.example}>
        <Text style={[styles.exampleTitle, { color: colors.textPrimary }]}>3. Header with Search</Text>
        <Header 
          title="Workouts"
          showSearch={true}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          showNotifications={true}
          onNotificationPress={() => console.log('Notifications pressed')}
        />
      </View>

      {/* Example 4: Header with User Avatar */}
      <View style={styles.example}>
        <Text style={[styles.exampleTitle, { color: colors.textPrimary }]}>4. Header with User Avatar</Text>
        <Header 
          title="Home"
          showUserInfo={true}
          onProfilePress={() => console.log('Profile pressed')}
        />
      </View>

      {/* Example 5: Minimal Header */}
      <View style={styles.example}>
        <Text style={[styles.exampleTitle, { color: colors.textPrimary }]}>5. Minimal Header</Text>
        <Header 
          title="Progress"
          variant="minimal"
        />
      </View>

      {/* Example 6: Custom Components */}
      <View style={styles.example}>
        <Text style={[styles.exampleTitle, { color: colors.textPrimary }]}>6. Custom Components</Text>
        <Header 
          title="Custom"
          leftComponent={
            <View style={[styles.customButton, { backgroundColor: colors.accentYellow }]}>
              <Text style={styles.customButtonText}>Menu</Text>
            </View>
          }
          rightComponent={
            <View style={[styles.customButton, { backgroundColor: colors.success }]}>
              <Text style={styles.customButtonText}>+</Text>
            </View>
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 24,
    textAlign: 'center',
  },
  example: {
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: '600',
    padding: 12,
    backgroundColor: '#f5f5f5',
  },
  customButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  customButtonText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 14,
  },
});

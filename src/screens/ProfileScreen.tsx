import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import { Header } from '../components';
import ProfileCard from '../components/ProfileCard';
import colors from '../theme/colors';

const ProfileScreen = () => {
  const [faceIdEnabled, setFaceIdEnabled] = useState(true);

  const PREFERENCES = [
    { id: '1', title: 'Currency', subtitle: 'USD', icon: 'cash-outline' },
    {
      id: '2',
      title: 'Appearance',
      subtitle: 'Dark',
      icon: 'moon-outline',
      isSwitch: true,
      value: faceIdEnabled,
      onToggle: () => setFaceIdEnabled(prev => !prev),
    },
    {
      id: '3',
      title: 'Notifications',
      icon: 'notifications-outline',
    },
  ];

  const SECURITY = [
    { id: '1', title: 'Change Password', icon: 'lock-closed-outline' },
    {
      id: '2',
      title: 'Face ID',
      icon: 'happy-outline',
      isSwitch: true,
      value: faceIdEnabled,
      onToggle: () => setFaceIdEnabled(prev => !prev),
    },
  ];

  return (
    <>
      <Header title="Profile" backArrow />
      <View style={styles.container}>
        {/* Profile Header */}
        <View style={styles.profileRow}>
          <Image
            source={{
              uri: 'https://i.pravatar.cc/150?img=12',
            }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.name}>Ethan Carter</Text>
            <Text style={styles.email}>ethan.carter@email.com</Text>
          </View>
        </View>

        {/* Preferences */}
        <View>
          <Text style={styles.sectionTitle}>Preferences</Text>
          {PREFERENCES.map(item => (
            <ProfileCard
              key={item.id}
              title={item.title}
              subtitle={item.subtitle}
              icon={item.icon}
              isSwitch={item.isSwitch}
              value={item.value}
              onToggle={item.onToggle}
            />
          ))}
        </View>

        {/* Security */}
        <View style={{ marginTop: 16 }}>
          <Text style={styles.sectionTitle}>Security</Text>
          {SECURITY.map(item => (
            <ProfileCard
              key={item.id}
              title={item.title}
              subtitle={item.subtitle}
              icon={item.icon}
              isSwitch={item.isSwitch}
              value={item.value}
              onToggle={item.onToggle}
            />
          ))}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  email: {
    fontSize: 14,
    fontWeight: '400',
    color: '#9CA3AF',
    marginTop: 2,
  },
  sectionTitle: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
    marginBottom: 14,
  },
});

export default ProfileScreen;

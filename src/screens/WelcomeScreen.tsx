import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../components';
import { Colors } from '../utils/colors';


export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Fyxlife 🌱</Text>
      <View style={{ flex: 1 }} />
      <Button title="Get Started" onPress={() => navigation.navigate('Onboarding')} />
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: Colors.backgroundLight },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center', marginTop: 32 },
});
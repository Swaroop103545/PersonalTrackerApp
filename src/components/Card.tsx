import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';


export default function Card({ title, subtitle, image, children }: any) {
  const { colors } = useThemeContext();
  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      {image ? <Image source={image} style={styles.image} resizeMode="cover" /> : null}
      <View style={styles.body}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
        {subtitle ? <Text style={{ color: colors.textSecondary }}>{subtitle}</Text> : null}
        {children}
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 12,
  },
  image: { width: '100%', height: 140 },
  body: { padding: 12 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
});
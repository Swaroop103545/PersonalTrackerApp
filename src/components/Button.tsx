import React from 'react';
import { TouchableOpacity, Text, StyleSheet, GestureResponderEvent } from 'react-native';
import { Colors } from '../utils/colors';


type Props = {
  title: string;
  onPress?: (e: GestureResponderEvent) => void;
  style?: any;
};


export default function Button({ title, onPress, style }: Props) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, style]} activeOpacity={0.85}>
      <Text style={styles.txt}>{title}</Text>
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
  btn: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
  txt: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';


export default function IconButton({ children, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.btn}>
      <View>{children}</View>
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
  btn: { padding: 8 },
});
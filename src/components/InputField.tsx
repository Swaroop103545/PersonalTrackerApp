import React from 'react';
import { View, TextInput, StyleSheet, Text, TextInputProps, NativeSyntheticEvent, TextInputFocusEventData } from 'react-native';
import { Colors } from '../utils/colors';

type Props = {
  placeholder?: string;
  value?: string;
  onChangeText?: (t: string) => void;
  onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
  label?: string;
  right?: React.ReactNode;
  error?: string;
  keyboardType?: TextInputProps["keyboardType"];
};

export default function InputField({
  placeholder,
  value,
  onChangeText,
  onBlur,
  label,
  right,
  error,
  keyboardType,
}: Props) {
  return (
    <View style={s.wrap}>
      <View style={[s.inputRow, error ? { borderColor: "red", borderWidth: 1 } : {}]}>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={Colors.secondary}
          style={s.input}
          value={value}
          onChangeText={onChangeText}
          onBlur={onBlur}
          keyboardType={keyboardType}
        />
        {right ? <View style={s.right}>{right}</View> : null}
      </View>
      {error ? <Text style={s.errorText}>{error}</Text> : null}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { marginBottom: 12 },
  label: { marginBottom: 6, color: Colors.primary, fontWeight: '600' },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 0.5,
    borderColor: Colors.secondary,
  },
  input: { flex: 1, fontSize: 16, color: Colors.primary, padding: 16 },
  right: { marginLeft: 8 },
  errorText: { color: 'red', fontSize: 12, marginTop: 4, marginLeft: 4 },
});

import React, {useState} from 'react';
import {
  KeyboardTypeOptions,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

import {useAppTheme} from '../context';
import {fontSize, fontWeight, radius, spacing} from '../styles/appStyles';

interface AppTextInputProps extends TextInputProps {
  label: string;
  value: string;
  placeholder: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  keyboardType?: KeyboardTypeOptions;
  onChangeText: (text: string) => void;
}

export function AppTextInput({
  label,
  value,
  placeholder,
  error,
  helperText,
  required = false,
  keyboardType = 'default',
  onChangeText,
  ...rest
}: AppTextInputProps): React.JSX.Element {
  const {colors} = useAppTheme();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.label,
          {
            color: colors.text,
          },
        ]}>
        {label}
        {required ? <Text style={{color: colors.danger}}> *</Text> : null}
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBackground,
            borderColor: error
              ? colors.danger
              : isFocused
                ? colors.inputFocusedBorder
                : colors.border,
            color: colors.text,
          },
        ]}
        value={value}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...rest}
      />

      {error ? (
        <Text
          style={[
            styles.error,
            {
              color: colors.danger,
            },
          ]}>
          {error}
        </Text>
      ) : null}

      {!error && helperText ? (
        <Text
          style={[
            styles.helper,
            {
              color: colors.textMuted,
            },
          ]}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 1,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  input: {
    minHeight: 54,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    fontSize: fontSize.md,
  },
  error: {
    marginTop: spacing.xs,
    fontSize: fontSize.xs,
  },
  helper: {
    marginTop: spacing.xs,
    fontSize: fontSize.xs,
  },
});
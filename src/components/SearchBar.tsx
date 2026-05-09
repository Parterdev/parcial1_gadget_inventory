import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {useAppTheme} from '../context';
import {fontSize, radius, spacing} from '../styles/appStyles';

interface SearchBarProps {
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
}

export function SearchBar({
  value,
  placeholder,
  onChangeText,
  onClear,
}: SearchBarProps): React.JSX.Element {
  const {colors} = useAppTheme();
  const hasValue = value.trim().length > 0;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: hasValue ? colors.primary : colors.border,
        },
      ]}>
      <Text style={styles.icon}>🔎</Text>

      <TextInput
        style={[
          styles.input,
          {
            color: colors.text,
          },
        ]}
        value={value}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={onChangeText}
      />

      {hasValue ? (
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.clearButton,
            {
              backgroundColor: colors.primaryLight,
            },
          ]}
          onPress={onClear}>
          <Text
            style={[
              styles.clearText,
              {
                color: colors.primary,
              },
            ]}>
            ×
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 52,
    borderRadius: radius.round,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  icon: {
    fontSize: fontSize.md,
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: fontSize.md,
    paddingVertical: 0,
  },
  clearButton: {
    width: 28,
    height: 28,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  clearText: {
    fontSize: 22,
    lineHeight: 24,
  },
});
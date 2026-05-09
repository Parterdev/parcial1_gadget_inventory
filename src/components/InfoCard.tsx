import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {useAppTheme} from '../context';
import {fontSize, fontWeight, radius, spacing} from '../styles/appStyles';

interface InfoCardProps {
  label: string;
  value: string;
  highlighted?: boolean;
}

export function InfoCard({
  label,
  value,
  highlighted = false,
}: InfoCardProps): React.JSX.Element {
  const {colors} = useAppTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: highlighted ? colors.successLight : colors.surface,
          borderColor: highlighted ? colors.success : colors.border,
        },
      ]}>
      <Text
        style={[
          styles.label,
          {
            color: highlighted ? colors.success : colors.textMuted,
          },
        ]}>
        {label}
      </Text>

      <Text
        style={[
          styles.value,
          {
            color: highlighted ? colors.success : colors.text,
          },
        ]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  label: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 1,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
});
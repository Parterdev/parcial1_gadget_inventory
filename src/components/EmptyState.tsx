import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {useAppTheme} from '../context';
import {fontSize, fontWeight, spacing} from '../styles/appStyles';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
}

export function EmptyState({
  icon = '📦',
  title,
  description,
}: EmptyStateProps): React.JSX.Element {
  const {colors} = useAppTheme();

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>

      <Text
        style={[
          styles.title,
          {
            color: colors.text,
          },
        ]}>
        {title}
      </Text>

      <Text
        style={[
          styles.description,
          {
            color: colors.textMuted,
          },
        ]}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  icon: {
    fontSize: 46,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: fontSize.md,
    textAlign: 'center',
    lineHeight: 22,
  },
});
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {useAppTheme} from '../context';
import {fontSize, fontWeight, radius, spacing} from '../styles/appStyles';

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  label?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
}

export function AppHeader({
  title,
  subtitle,
  label = 'INVENTARIO',
  showBackButton = false,
  onBackPress,
}: AppHeaderProps): React.JSX.Element {
  const {colors, isDarkMode, toggleTheme} = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.primaryDark,
        },
      ]}>
      <View style={styles.topRow}>
        <View style={styles.titleWrapper}>
          {showBackButton ? (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onBackPress}
              style={styles.backButton}>
              <Text style={styles.backText}>←</Text>
            </TouchableOpacity>
          ) : null}

          <View style={styles.titleContent}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={toggleTheme}
          style={[
            styles.themeButton,
            {
              backgroundColor: isDarkMode ? colors.surfaceMuted : '#FFFFFF',
              borderColor: colors.border,
            },
          ]}>
          <Text style={styles.themeIcon}>{isDarkMode ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: spacing.md,
  },
  titleContent: {
    flex: 1,
  },
  backButton: {
    marginRight: spacing.md,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  label: {
    color: '#AAB6C5',
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    letterSpacing: 2,
    marginBottom: spacing.xs,
  },
  title: {
    color: '#FFFFFF',
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  subtitle: {
    color: '#AAB6C5',
    fontSize: fontSize.sm,
    marginTop: spacing.xs,
  },
  themeButton: {
    width: 56,
    height: 56,
    borderRadius: radius.round,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeIcon: {
    fontSize: fontSize.lg,
  },
});
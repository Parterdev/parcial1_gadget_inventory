import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {useAppTheme} from '../context';
import {Gadget} from '../types';
import {formatCurrency, getGadgetVisualStyle} from '../utils';
import {fontSize, fontWeight, radius, shadow, spacing} from '../styles/appStyles';

interface GadgetCardProps {
  gadget: Gadget;
  onPress: () => void;
}

export function GadgetCard({
  gadget,
  onPress,
}: GadgetCardProps): React.JSX.Element {
  const {colors} = useAppTheme();
  const visualStyle = getGadgetVisualStyle(gadget.category);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}>
      <View
        style={[
          styles.iconBox,
          {
            backgroundColor: visualStyle.background,
          },
        ]}>
        <Text style={styles.icon}>{visualStyle.icon}</Text>
      </View>

      <View style={styles.info}>
        <Text
          style={[
            styles.name,
            {
              color: colors.text,
            },
          ]}
          numberOfLines={1}>
          {gadget.name}
        </Text>

        <Text
          style={[
            styles.brand,
            {
              color: colors.textMuted,
            },
          ]}
          numberOfLines={1}>
          {gadget.brand}
        </Text>

        <View
          style={[
            styles.categoryPill,
            {
              backgroundColor: visualStyle.background,
            },
          ]}>
          <Text
            style={[
              styles.categoryText,
              {
                color: visualStyle.text,
              },
            ]}>
            {gadget.category.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.priceBox}>
        <Text
          style={[
            styles.price,
            {
              color: colors.success,
            },
          ]}>
          {formatCurrency(gadget.price)}
        </Text>

        <Text
          style={[
            styles.year,
            {
              color: colors.textMuted,
            },
          ]}>
          {gadget.purchaseYear}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: {
    fontSize: 28,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  brand: {
    fontSize: fontSize.sm,
    marginBottom: spacing.sm,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    borderRadius: radius.round,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  categoryText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
  },
  priceBox: {
    alignItems: 'flex-end',
    marginLeft: spacing.sm,
  },
  price: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  year: {
    fontSize: fontSize.xs,
  },
});
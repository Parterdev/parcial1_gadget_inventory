import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

import {useAppTheme} from '../context';
import {fontSize, fontWeight, radius, shadow} from '../styles/appStyles';

interface FloatingActionButtonProps {
  onPress: () => void;
}

export function FloatingActionButton({
  onPress,
}: FloatingActionButtonProps): React.JSX.Element {
  const {colors} = useAppTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: colors.fabBackground,
        },
      ]}>
      <Text style={styles.icon}>+</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    width: 64,
    height: 64,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.floating,
  },
  icon: {
    color: '#FFFFFF',
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.regular,
    lineHeight: 36,
  },
});
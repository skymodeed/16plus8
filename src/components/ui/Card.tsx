import React from 'react';
import { View, StyleSheet, ViewStyle, ViewProps } from 'react-native';
import { colors, spacing, theme } from '@/theme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  style,
  ...props
}) => {
  const cardStyles = [
    styles.base,
    styles[variant],
    padding !== 'none' && styles[`padding${padding.charAt(0).toUpperCase()}${padding.slice(1)}`],
    style,
  ];

  return (
    <View style={cardStyles} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.background,
    borderRadius: theme.borderRadius.xl,
  },
  default: {
    backgroundColor: colors.background,
    ...theme.shadows.sm,
  },
  elevated: {
    backgroundColor: colors.background,
    ...theme.shadows.md,
  },
  outlined: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  paddingSm: {
    padding: spacing[3],
  },
  paddingMd: {
    padding: spacing[4],
  },
  paddingLg: {
    padding: spacing[6],
  },
});

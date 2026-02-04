import React from 'react';
import { View, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, spacing, typography } from '@/theme';

type ProgressSize = 'sm' | 'md' | 'lg' | 'xl';

interface ProgressRingProps {
  progress: number; // 0-100
  size?: ProgressSize;
  strokeWidth?: number;
  color?: string;
  backgroundColor?: string;
  children?: React.ReactNode;
  style?: ViewStyle;
}

const sizeMap: Record<ProgressSize, number> = {
  sm: 80,
  md: 120,
  lg: 180,
  xl: 240,
};

export const ProgressRing: React.FC<ProgressRingProps> = ({
  progress,
  size = 'md',
  strokeWidth,
  color = colors.primary[500],
  backgroundColor = colors.gray[200],
  children,
  style,
}) => {
  const ringSize = sizeMap[size];
  const ringStrokeWidth = strokeWidth || ringSize / 10;
  const radius = (ringSize - ringStrokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (Math.min(progress, 100) / 100) * circumference;

  return (
    <View style={[styles.container, { width: ringSize, height: ringSize }, style]}>
      <Svg width={ringSize} height={ringSize}>
        {/* Background circle */}
        <Circle
          cx={ringSize / 2}
          cy={ringSize / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={ringStrokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <Circle
          cx={ringSize / 2}
          cy={ringSize / 2}
          r={radius}
          stroke={color}
          strokeWidth={ringStrokeWidth}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${ringSize / 2} ${ringSize / 2})`}
        />
      </Svg>
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

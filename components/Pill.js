import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';

const VARIANTS = {
  white: { bg: colors.SURFACE, fg: colors.TEXT, border: colors.BORDER },
  green: { bg: colors.GREEN, fg: colors.GREEN_DEEP, border: colors.GREEN },
  greenSoft: { bg: colors.GREEN_SOFT, fg: colors.GREEN_DEEP, border: colors.GREEN_SOFT },
  blue: { bg: colors.BLUE, fg: colors.WHITE, border: colors.BLUE },
};

export default function Pill({ text, variant = 'white', icon, onPress, style }) {
  const theme = VARIANTS[variant] || VARIANTS.white;
  const content = (
    <>
      {icon ? <Ionicons name={icon} size={12} color={theme.fg} /> : null}
      <Text style={[styles.text, { color: theme.fg }]} numberOfLines={1}>{text}</Text>
    </>
  );
  const base = [styles.pill, { backgroundColor: theme.bg, borderColor: theme.border }, style];

  if (onPress) {
    return (
      <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [base, pressed && { opacity: 0.8 }]}>
        {content}
      </Pressable>
    );
  }
  return <View style={base}>{content}</View>;
}

const styles = StyleSheet.create({
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: radius.pill, borderWidth: 1, alignSelf: 'flex-start' },
  text: { ...typography.label },
});

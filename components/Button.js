import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius } from '../constants/theme';

const VARIANTS = {
  primary: { bg: colors.ORANGE, fg: colors.TEXT },
  soft: { bg: colors.CARD_MUTED, fg: colors.TEXT },
  green: { bg: colors.GREEN_ACTION, fg: colors.WHITE },
  danger: { bg: colors.DANGER_SOFT, fg: colors.DANGER },
};

export default function Button({ title, onPress, variant = 'primary', icon = 'arrow-forward', loading = false, disabled = false, style }) {
  const theme = VARIANTS[variant] || VARIANTS.primary;
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
      onPress={onPress}
      disabled={inactive}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: theme.bg },
        pressed && !inactive && styles.pressed,
        inactive && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={theme.fg} />
      ) : (
        <>
          <Text style={[styles.text, { color: theme.fg }]} numberOfLines={1}>{title}</Text>
          {icon ? <Ionicons name={icon} size={18} color={theme.fg} /> : null}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 52, paddingHorizontal: 20, paddingVertical: 14, borderRadius: radius.md },
  pressed: { opacity: 0.86, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.45 },
  text: { fontSize: 15, fontWeight: '700', flexShrink: 1 },
});

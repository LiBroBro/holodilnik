import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';

const VARIANTS = {
  primary: { bg: colors.ORANGE, fg: colors.TEXT },
  green: { bg: colors.GREEN_ACTION, fg: colors.WHITE },
  soft: { bg: colors.GREEN_SOFT, fg: colors.TEXT },
  danger: { bg: colors.DANGER_SOFT, fg: colors.DANGER },
};

export default function PrimaryButton({ title, onPress, variant = 'primary', icon = 'arrow-forward', loading, disabled, style }) {
  const v = VARIANTS[variant];
  const isDisabled = disabled || loading;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={isDisabled}
      style={({ pressed }) => [styles.base, { backgroundColor: v.bg }, pressed && !isDisabled && { opacity: 0.85 }, isDisabled && { opacity: 0.5 }, style]}>
      {loading ? <ActivityIndicator color={v.fg} /> : (
        <>
          <Text style={[styles.text, { color: v.fg }]}>{title}</Text>
          {icon ? <Ionicons name={icon} size={18} color={v.fg} /> : null}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, paddingHorizontal: 20, borderRadius: radius.md },
  text: { ...typography.bodyMedium, fontSize: 16, fontWeight: '700' },
});
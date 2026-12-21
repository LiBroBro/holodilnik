import React from 'react';
import { View, Text, Pressable, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';

export default function RowCard({ icon, title, subtitle, right = 'chevron', value, onSwitch, onPress }) {
  const body = (
    <>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={17} color={colors.TEXT} />
      </View>
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {right === 'chevron' ? <Ionicons name="chevron-forward" size={18} color={colors.TEXT_MUTED} /> : null}
      {right === 'switch' ? (
        <Switch
          value={value}
          onValueChange={onSwitch}
          trackColor={{ false: colors.BORDER, true: colors.GREEN_ACTION }}
          thumbColor={colors.WHITE}
          ios_backgroundColor={colors.BORDER}
        />
      ) : null}
    </>
  );

  if (onPress) {
    return (
      <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.row, pressed && { opacity: 0.85 }]}>
        {body}
      </Pressable>
    );
  }
  return <View style={styles.row}>{body}</View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.md, padding: 14, marginBottom: 10 },
  iconBox: { width: 34, height: 34, borderRadius: radius.sm, backgroundColor: colors.GREEN_SOFT, alignItems: 'center', justifyContent: 'center' },
  texts: { flex: 1 },
  title: { ...typography.bodyMedium, color: colors.TEXT },
  subtitle: { ...typography.caption, color: colors.TEXT_MUTED, marginTop: 2 },
});

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius } from '../constants/theme';

export default function IngredientChip({ name, onRemove, onPress, selected }) {
  const body = (
    <>
      <Text style={[styles.text, selected && { color: colors.WHITE }]}>{name}</Text>
      {onRemove && (
        <Pressable onPress={onRemove} hitSlop={8} accessibilityLabel={`Удалить ${name}`}>
          <Ionicons name="close-circle" size={18} color={colors.TEXT_MUTED} />
        </Pressable>
      )}
      {onPress && !onRemove && (
        <Ionicons name={selected ? 'checkmark' : 'add'} size={16} color={selected ? colors.WHITE : colors.PRIMARY} />
      )}
    </>
  );
  const chipStyle = [styles.chip, selected && { backgroundColor: colors.PRIMARY }];
  if (onPress) return <Pressable onPress={onPress} style={({ pressed }) => [chipStyle, pressed && { opacity: 0.8 }]}>{body}</Pressable>;
  return <View style={chipStyle}>{body}</View>;
}

const styles = StyleSheet.create({
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.PRIMARY_SOFT, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.pill, marginRight: 8, marginBottom: 8 },
  text: { color: colors.PRIMARY, fontSize: 14, fontWeight: '500' },
});
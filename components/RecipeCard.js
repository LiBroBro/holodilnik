import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { radius, typography, shadows } from '../constants/theme';
import Pill from './Pill';

export default function RecipeCard({ recipe, onPress }) {
  const complete = recipe.missing.length === 0;

  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.card, shadows.card, pressed && { opacity: 0.9 }]}>
      <View style={styles.tile}>
        <Text style={styles.emoji}>{recipe.emoji}</Text>
      </View>
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={2}>{recipe.title}</Text>
        <Text style={styles.meta}>{recipe.time} · {recipe.difficulty}</Text>
      </View>
      <Pill text={complete ? 'ВСЁ ДОМА' : 'НЕ ХВАТАЕТ ' + recipe.missing.length} variant={complete ? 'green' : 'blue'} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.lg, padding: 14, marginBottom: 10 },
  tile: { width: 46, height: 46, borderRadius: radius.md, backgroundColor: colors.GREEN_SOFT, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 23 },
  texts: { flex: 1 },
  title: { ...typography.h3, color: colors.TEXT },
  meta: { ...typography.caption, color: colors.TEXT_MUTED, marginTop: 3 },
});

import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { radius, typography, shadows } from '../constants/theme';
import { PillBadge } from './ui';

export default function RecipeCard({ recipe, onPress }) {
  const full = recipe.missing.length === 0;
  return (
    <Pressable style={({ pressed }) => [styles.card, shadows.card, pressed && { opacity: 0.9 }]} onPress={onPress}>
      <View style={styles.emojiBox}><Text style={{ fontSize: 24 }}>{recipe.emoji}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={[typography.h3, { color: colors.TEXT }]} numberOfLines={2}>{recipe.title}</Text>
        <Text style={[typography.caption, { color: colors.TEXT_MUTED, marginTop: 4 }]}>{recipe.time} • {recipe.products.length} инг.</Text>
      </View>
      <PillBadge text={full ? 'ВСЁ ДОМА' : `НЕ ХВАТАЕТ ${recipe.missing.length}`} variant={full ? 'green' : 'blue'} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.lg, padding: 14, marginBottom: 12 },
  emojiBox: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.GREEN_SOFT, alignItems: 'center', justifyContent: 'center' },
});
import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';

export default function ProductCard({ product, selected, onPress, index = 0 }) {
  const enter = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(enter, {
      toValue: 1,
      duration: 320,
      delay: Math.min(index, 8) * 45,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [enter, index]);

  return (
    <Animated.View style={{ opacity: enter, transform: [{ translateY: enter.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }] }}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        accessibilityLabel={product.name}
        onPress={onPress}
        style={({ pressed }) => [styles.card, selected && styles.cardSelected, pressed && styles.pressed]}
      >
        <View style={styles.top}>
          <Text style={styles.emoji}>{product.emoji}</Text>
          <View style={[styles.mark, selected && styles.markSelected]}>
            <Ionicons name={selected ? 'checkmark' : 'add'} size={13} color={selected ? colors.WHITE : colors.TEXT_MUTED} />
          </View>
        </View>
        <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { width: 104, height: 92, backgroundColor: colors.CARD_MUTED, borderRadius: radius.md, padding: 12, marginRight: 8, marginBottom: 8, justifyContent: 'space-between' },
  cardSelected: { backgroundColor: colors.GREEN },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
  top: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  emoji: { fontSize: 22 },
  mark: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, alignItems: 'center', justifyContent: 'center' },
  markSelected: { backgroundColor: colors.GREEN_DEEP, borderColor: colors.GREEN_DEEP },
  name: { ...typography.caption, color: colors.TEXT },
});

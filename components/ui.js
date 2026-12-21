import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, Switch, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';

const PILLS = {
  white: { bg: colors.SURFACE, fg: colors.TEXT, bd: colors.BORDER },
  green: { bg: colors.GREEN, fg: colors.GREEN_DEEP, bd: colors.GREEN },
  greenSoft: { bg: colors.GREEN_SOFT, fg: colors.GREEN_DEEP, bd: colors.GREEN_SOFT },
  blue: { bg: colors.BLUE_SOLID, fg: colors.WHITE, bd: colors.BLUE_SOLID },
};
export function PillBadge({ text, variant = 'white' }) {
  const v = PILLS[variant];
  return <View style={[s.pill, { backgroundColor: v.bg, borderColor: v.bd }]}><Text style={[typography.label, { color: v.fg }]}>{text}</Text></View>;
}

export function ScreenHeader({ backLabel = 'НАЗАД', onBack, step, right }) {
  return (
    <View style={s.header}>
      {onBack ? (
        <Pressable style={s.back} onPress={onBack} accessibilityRole="button" accessibilityLabel="Назад">
          <Ionicons name="arrow-back" size={14} color={colors.TEXT} />
          <Text style={[typography.label, { color: colors.TEXT }]}>{backLabel}</Text>
        </Pressable>
      ) : <View />}
      {step ? <Text style={[typography.label, { color: colors.TEXT_MUTED }]}>{step}</Text> : null}
      {right || <View />}
    </View>
  );
}

export function FridgeArt({ size = 96 }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.2, backgroundColor: colors.WHITE, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.52, height: size * 0.72, borderRadius: 8, backgroundColor: colors.BLUE, overflow: 'hidden' }}>
        <View style={{ height: '38%', borderBottomWidth: 3, borderBottomColor: colors.WHITE }} />
        <View style={{ position: 'absolute', left: 5, top: '10%', width: 3, height: '16%', borderRadius: 2, backgroundColor: colors.WHITE }} />
        <View style={{ position: 'absolute', left: 5, top: '48%', width: 3, height: '20%', borderRadius: 2, backgroundColor: colors.WHITE }} />
      </View>
    </View>
  );
}

export function TextField({ label, value, onChangeText, placeholder, icon, secure, error, multiline, keyboardType, autoCapitalize }) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);
  return (
    <View style={{ marginBottom: 16 }}>
      {label ? <Text style={[typography.caption, { color: colors.TEXT, marginBottom: 8 }]}>{label}</Text> : null}
      <View style={[s.inputBox, focused && { borderColor: colors.GREEN_ACTION }, error && { borderColor: colors.DANGER }, multiline && { alignItems: 'flex-start' }]}>
        <TextInput
          style={[s.input, multiline && { height: 96, textAlignVertical: 'top' }]}
          value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.TEXT_MUTED}
          secureTextEntry={secure && hidden} multiline={multiline} keyboardType={keyboardType} autoCapitalize={autoCapitalize || 'none'}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        />
        {secure ? (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={8}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={colors.TEXT_MUTED} />
          </Pressable>
        ) : icon ? <Ionicons name={icon} size={20} color={colors.TEXT_MUTED} /> : null}
      </View>
      {error ? <Text style={[typography.caption, { color: colors.DANGER, marginTop: 6 }]}>{error}</Text> : null}
    </View>
  );
}

export function RowCard({ icon, title, subtitle, right = 'chevron', value, onSwitch, onPress }) {
  const body = (
    <>
      <View style={s.rowIcon}><Ionicons name={icon} size={18} color={colors.TEXT} /></View>
      <View style={{ flex: 1 }}>
        <Text style={[typography.bodyMedium, { color: colors.TEXT }]}>{title}</Text>
        {subtitle ? <Text style={[typography.caption, { color: colors.TEXT_MUTED, marginTop: 2 }]} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {right === 'chevron' ? <Ionicons name="chevron-forward" size={18} color={colors.TEXT_MUTED} /> : null}
      {right === 'switch' ? <Switch value={value} onValueChange={onSwitch} trackColor={{ false: colors.BORDER, true: colors.GREEN_ACTION }} thumbColor={colors.WHITE} /> : null}
    </>
  );
  if (onPress) return <Pressable style={({ pressed }) => [s.row, pressed && { opacity: 0.85 }]} onPress={onPress}>{body}</Pressable>;
  return <View style={s.row}>{body}</View>;
}

export function ProductCard({ product, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.product, selected && { backgroundColor: colors.GREEN }, pressed && { opacity: 0.85 }]} accessibilityRole="button">
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Text style={{ fontSize: 22 }}>{product.emoji}</Text>
        <View style={[s.mark, selected && { backgroundColor: colors.GREEN_DEEP, borderColor: colors.GREEN_DEEP }]}>
          <Ionicons name={selected ? 'checkmark' : 'add'} size={12} color={selected ? colors.WHITE : colors.TEXT_MUTED} />
        </View>
      </View>
      <Text style={[typography.caption, { color: colors.TEXT, marginTop: 10 }]} numberOfLines={1}>{product.name}</Text>
    </Pressable>
  );
}

export function SkeletonCard() {
  const opacity = useRef(new Animated.Value(0.5)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0.5, duration: 600, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [opacity]);
  return (
    <Animated.View style={[s.row, { opacity }]}>
      <View style={{ width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.CARD_MUTED }} />
      <View style={{ flex: 1, gap: 8 }}>
        <View style={{ height: 14, width: '80%', borderRadius: 4, backgroundColor: colors.CARD_MUTED }} />
        <View style={{ height: 14, width: '50%', borderRadius: 4, backgroundColor: colors.CARD_MUTED }} />
      </View>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  pill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill, borderWidth: 1, alignSelf: 'flex-start' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, gap: 8 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 8 },
  inputBox: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.md, paddingHorizontal: 14 },
  input: { flex: 1, paddingVertical: 14, ...typography.body, color: colors.TEXT },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.md, padding: 14, marginBottom: 12 },
  rowIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.GREEN_SOFT, alignItems: 'center', justifyContent: 'center' },
  product: { width: 104, height: 96, backgroundColor: colors.CARD_MUTED, borderRadius: radius.md, padding: 12, marginRight: 8, marginBottom: 8 },
  mark: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, alignItems: 'center', justifyContent: 'center' },
});
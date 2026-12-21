import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';

export default function TextField({
  label, value, onChangeText, placeholder, icon, secure = false,
  error, multiline = false, keyboardType, autoCapitalize = 'none', style,
}) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);

  return (
    <View style={[styles.wrap, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.box, focused && styles.focused, !!error && styles.errored, multiline && styles.multiline]}>
        <TextInput
          style={[styles.input, multiline && styles.inputMultiline]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.TEXT_MUTED}
          secureTextEntry={secure && hidden}
          multiline={multiline}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {secure ? (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10} accessibilityRole="button">
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.TEXT_MUTED} />
          </Pressable>
        ) : icon ? (
          <Ionicons name={icon} size={18} color={colors.TEXT_MUTED} />
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: { ...typography.caption, color: colors.TEXT, marginBottom: 8 },
  box: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.md, paddingHorizontal: 14 },
  focused: { borderColor: colors.GREEN_ACTION },
  errored: { borderColor: colors.DANGER },
  multiline: { alignItems: 'flex-start' },
  input: { flex: 1, paddingVertical: 14, ...typography.body, color: colors.TEXT },
  inputMultiline: { height: 96, textAlignVertical: 'top' },
  error: { ...typography.caption, color: colors.DANGER, marginTop: 6 },
});

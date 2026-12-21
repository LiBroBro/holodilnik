import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';
import Button from './Button';

export default function EmptyState({ icon = 'leaf-outline', title, text, actionTitle, onAction }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.circle}>
        <Ionicons name={icon} size={26} color={colors.GREEN_DEEP} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {text ? <Text style={styles.text}>{text}</Text> : null}
      {actionTitle ? <Button title={actionTitle} onPress={onAction} style={styles.button} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.lg, padding: 24, marginBottom: 10 },
  circle: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.GREEN_SOFT, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  title: { ...typography.h3, color: colors.TEXT, textAlign: 'center', marginBottom: 6 },
  text: { ...typography.body, color: colors.TEXT_MUTED, textAlign: 'center', lineHeight: 20 },
  button: { marginTop: 16, alignSelf: 'stretch' },
});

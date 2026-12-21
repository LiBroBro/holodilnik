import React from 'react';
import { View, Text } from 'react-native';
import Pill from './Pill';
import { colors } from '../constants/colors';
import { typography } from '../constants/theme';

export default function ScreenHeader({ backLabel = 'НАЗАД', onBack, step, right }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 24 }}>
      {onBack ? <Pill text={backLabel} icon="arrow-back" onPress={onBack} /> : <View />}
      {step ? <Text style={[typography.label, { color: colors.TEXT_MUTED }]}>{step}</Text> : null}
      {right || <View />}
    </View>
  );
}

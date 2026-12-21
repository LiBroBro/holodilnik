import React from 'react';
import { View } from 'react-native';
import { colors } from '../constants/colors';

export default function FridgeArt({ size = 120 }) {
  const bodyWidth = size * 0.42;
  const bodyHeight = size * 0.62;

  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.18, backgroundColor: colors.WHITE, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: bodyWidth, height: bodyHeight, borderRadius: 6, backgroundColor: colors.BLUE, overflow: 'hidden' }}>
        <View style={{ height: '36%', borderBottomWidth: 2.5, borderBottomColor: colors.WHITE }} />
        <View style={{ position: 'absolute', left: 5, top: '9%', width: 2.5, height: '17%', borderRadius: 2, backgroundColor: colors.WHITE }} />
        <View style={{ position: 'absolute', left: 5, top: '46%', width: 2.5, height: '22%', borderRadius: 2, backgroundColor: colors.WHITE }} />
        <View style={{ position: 'absolute', right: -3, top: '18%', width: 6, height: 6, borderRadius: 3, backgroundColor: colors.ORANGE }} />
        <View style={{ position: 'absolute', left: -3, bottom: '16%', width: 5, height: 5, borderRadius: 3, backgroundColor: colors.GREEN_ACTION }} />
      </View>
    </View>
  );
}

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import Pill from '../components/Pill';
import Button from '../components/Button';
import FridgeArt from '../components/FridgeArt';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';

export default function StartScreen({ navigation }) {
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: 1, duration: 2400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(float, { toValue: 0, duration: 2400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [float]);

  return (
    <Screen
      background={colors.MINT}
      scroll={false}
      footer={
        <>
          <Button title="Запустить" onPress={() => navigation.navigate('Login')} />
          <Text style={styles.footerNote}>Выбор продуктов займёт меньше минуты</Text>
        </>
      }
    >
      <ScreenHeader step="01 / 04" right={<Pill text="КУХНЯ ДОМА" />} />

      <View style={styles.hero}>
        <Pill text="ИДЕЯ НА УЖИН" />
        <View style={styles.heroStage}>
          <View style={styles.ringOuter} />
          <View style={styles.ringInner} />
          <Animated.View style={{ transform: [{ translateY: float.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) }] }}>
            <FridgeArt size={132} />
          </Animated.View>
          <View style={[styles.dot, styles.dotBlue]}>
            <Ionicons name="sparkles" size={12} color={colors.WHITE} />
          </View>
          <View style={[styles.dot, styles.dotOrange]}>
            <Ionicons name="add" size={13} color={colors.WHITE} />
          </View>
        </View>
        <Text style={styles.heroCaption}>РЕЦЕПТЫ ИЗ ТОГО, ЧТО ЕСТЬ</Text>
      </View>

      <Text style={styles.titleFirst}>Что в</Text>
      <Text style={styles.titleSecond}>холодильнике?</Text>
      <Text style={styles.lead}>Отметь продукты, которые есть дома, и найди рецепт на сегодня.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.GREEN, borderRadius: radius.xl, padding: 16, marginBottom: 24 },
  heroStage: { height: 188, alignItems: 'center', justifyContent: 'center' },
  ringOuter: { position: 'absolute', width: 178, height: 178, borderRadius: 89, borderWidth: 1, borderColor: 'rgba(51,81,42,0.14)' },
  ringInner: { position: 'absolute', width: 148, height: 148, borderRadius: 74, borderWidth: 1, borderColor: 'rgba(51,81,42,0.10)' },
  dot: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  dotBlue: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.BLUE, right: 14, top: 44 },
  dotOrange: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.ORANGE, left: 16, bottom: 44 },
  heroCaption: { ...typography.label, color: colors.GREEN_DEEP },
  titleFirst: { ...typography.h1, fontSize: 32, color: colors.TEXT },
  titleSecond: { ...typography.h1, fontSize: 32, color: colors.TEXT, marginBottom: 12 },
  lead: { ...typography.body, color: colors.TEXT, lineHeight: 21, opacity: 0.75 },
  footerNote: { ...typography.caption, color: colors.TEXT_MUTED, textAlign: 'center', marginTop: 12 },
});

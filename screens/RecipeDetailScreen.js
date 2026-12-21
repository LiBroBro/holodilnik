import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import Pill from '../components/Pill';
import Button from '../components/Button';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';
import { PRODUCTS } from '../constants/products';
import { getRecipeById } from '../api/recipesApi';
import { useAppStore } from '../store/fridgeStore';

export default function RecipeDetailScreen({ route, navigation }) {
  const recipeId = route.params ? route.params.recipeId : null;
  const { selected, custom, consumeProducts } = useAppStore();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const all = [...PRODUCTS, ...custom];
  const nameOf = (id) => {
    const found = all.find((p) => p.id === id);
    return found ? found.name : id;
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getRecipeById(recipeId);
        if (!cancelled) setRecipe(result);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Не удалось загрузить рецепт');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [recipeId, attempt]);

  const cook = useCallback(() => {
    if (!recipe) return;
    const used = recipe.products.filter((id) => selected.includes(id));
    if (!used.length) {
      Alert.alert('Нечего списывать', 'В холодильнике нет ингредиентов этого блюда - отметь их на экране продуктов.');
      return;
    }
    Alert.alert('Приготовить блюдо?', 'Спишем использованные продукты: ' + used.map(nameOf).join(', ').toLowerCase() + '.', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Приготовить',
        onPress: () => {
          consumeProducts(used);
          Alert.alert('Готово!', 'Продукты списаны из холодильника. Приятного аппетита!', [
            { text: 'Отлично', onPress: () => navigation.goBack() },
          ]);
        },
      },
    ]);
  }, [recipe, selected, consumeProducts, navigation]);

  if (loading) {
    return (
      <Screen>
        <ScreenHeader onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </Screen>
    );
  }

  if (error || !recipe) {
    return (
      <Screen>
        <ScreenHeader onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />
        <EmptyState icon="cloud-offline-outline" title="Ошибка" text={error} actionTitle="Повторить" onAction={() => setAttempt((a) => a + 1)} />
      </Screen>
    );
  }

  const missing = recipe.products.filter((id) => !selected.includes(id));

  return (
    <Screen footer={<Button title="Приготовить" icon="restaurant-outline" onPress={cook} />}>
      <ScreenHeader onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />

      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>{recipe.emoji}</Text>
      </View>

      <Text style={styles.title}>{recipe.title}</Text>
      <Text style={styles.lead}>{recipe.description}</Text>

      <View style={styles.metaRow}>
        <Pill text={recipe.time} icon="time-outline" />
        <Pill text={recipe.difficulty} icon="speedometer-outline" />
        <Pill text={missing.length ? 'НЕ ХВАТАЕТ ' + missing.length : 'ВСЁ ДОМА'} variant={missing.length ? 'blue' : 'green'} />
      </View>

      <Text style={styles.section}>ИНГРЕДИЕНТЫ</Text>
      <View style={styles.chips}>
        {recipe.products.map((id) => (
          <Pill
            key={id}
            text={nameOf(id)}
            variant={missing.includes(id) ? 'white' : 'greenSoft'}
            icon={missing.includes(id) ? 'add-outline' : 'checkmark'}
            style={{ marginBottom: 8 }}
          />
        ))}
      </View>

      <Text style={styles.section}>ПРИГОТОВЛЕНИЕ</Text>
      {recipe.steps.map((step, index) => (
        <View key={'step-' + index} style={styles.step}>
          <View style={styles.stepNum}>
            <Text style={styles.stepNumText}>{index + 1}</Text>
          </View>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.GREEN, borderRadius: radius.xl, alignItems: 'center', justifyContent: 'center', paddingVertical: 36, marginBottom: 20 },
  heroEmoji: { fontSize: 68 },
  title: { ...typography.h1, color: colors.TEXT, marginBottom: 8 },
  lead: { ...typography.body, color: colors.TEXT_MUTED, lineHeight: 20 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  section: { ...typography.label, color: colors.TEXT_MUTED, marginTop: 24, marginBottom: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  step: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  stepNum: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.GREEN, alignItems: 'center', justifyContent: 'center' },
  stepNumText: { ...typography.caption, color: colors.GREEN_DEEP, fontWeight: '700' },
  stepText: { flex: 1, ...typography.body, color: colors.TEXT, lineHeight: 21 },
});

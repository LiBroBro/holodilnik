import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import Pill from '../components/Pill';
import RecipeCard from '../components/RecipeCard';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';
import { colors } from '../constants/colors';
import { typography, plural } from '../constants/theme';
import { useAppStore } from '../store/fridgeStore';
import { findRecipesByProducts } from '../api/recipesApi';

export default function RecipesScreen({ navigation }) {
  const { selected } = useAppStore();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const load = useCallback(() => setAttempt((a) => a + 1), []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await findRecipesByProducts(selected);
        if (!cancelled) setRecipes(result);
      } catch (e) {
        if (!cancelled) setError('Не удалось подобрать рецепты. Попробуй ещё раз.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [selected, attempt]);

  return (
    <Screen>
      <ScreenHeader onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />

      <Pill text="ПОДБОР РЕЦЕПТОВ" variant="greenSoft" />
      <Text style={styles.title}>Рецепты для тебя</Text>
      <Text style={styles.lead}>
        {loading
          ? 'Смотрим, что можно приготовить из твоих продуктов…'
          : recipes.length
            ? 'Нашли ' + recipes.length + ' ' + plural(recipes.length, ['рецепт', 'рецепта', 'рецептов']) + ' по твоим продуктам.'
            : 'По выбранным продуктам пока ничего не нашлось.'}
      </Text>

      <View style={{ marginTop: 20 }}>
        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : error ? (
          <EmptyState icon="cloud-offline-outline" title="Ошибка загрузки" text={error} actionTitle="Повторить" onAction={load} />
        ) : recipes.length ? (
          recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} onPress={() => navigation.navigate('RecipeDetail', { recipeId: recipe.id })} />
          ))
        ) : (
          <EmptyState
            icon="search-outline"
            title="Ничего не нашлось"
            text="Добавь ещё пару продуктов - например, яйца или хлеб."
            actionTitle="Добавить продукты"
            onAction={() => navigation.goBack()}
          />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.h1, color: colors.TEXT, marginTop: 12, marginBottom: 8 },
  lead: { ...typography.body, color: colors.TEXT_MUTED, lineHeight: 20 },
});

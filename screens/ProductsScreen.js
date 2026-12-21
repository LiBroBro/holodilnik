import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import Pill from '../components/Pill';
import ProductCard from '../components/ProductCard';
import TextField from '../components/TextField';
import Button from '../components/Button';
import { colors } from '../constants/colors';
import { typography } from '../constants/theme';
import { PRODUCTS } from '../constants/products';
import { useAppStore } from '../store/fridgeStore';

const toColumns = (items, size) => {
  const columns = [];
  for (let i = 0; i < items.length; i += size) columns.push(items.slice(i, i + size));
  return columns;
};

export default function ProductsScreen({ navigation }) {
  const { user, selected, custom, toggleProduct, addCustomProduct, logout } = useAppStore();
  const [customName, setCustomName] = useState('');

  const all = useMemo(() => [...PRODUCTS, ...custom], [custom]);
  const columns = useMemo(() => toColumns(all, 2), [all]);
  const selectedNames = all.filter((p) => selected.includes(p.id)).map((p) => p.name.toLowerCase());

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    Alert.alert('Выйти из аккаунта?', 'Ты вернёшься на стартовый экран. Продукты и заметки сохранятся.', [
      { text: 'Остаться', style: 'cancel' },
      {
        text: 'Выйти',
        style: 'destructive',
        onPress: () => {
          logout();
          navigation.reset({ index: 0, routes: [{ name: 'Start' }] });
        },
      },
    ]);
  };

  const addCustom = () => {
    addCustomProduct(customName);
    setCustomName('');
  };

  return (
    <Screen
      footer={
        <>
          <Text style={styles.selectedLine} numberOfLines={2}>
            {selectedNames.length ? 'Выбрано: ' + selectedNames.join(', ') : 'Пока ничего не выбрано'}
          </Text>
          <Button title="Найти рецепты" disabled={!selected.length} onPress={() => navigation.navigate('Recipes')} style={{ marginTop: 10 }} />
        </>
      }
    >
      <ScreenHeader
        step="04 / 04"
        onBack={handleBack}
        right={<Pill text="АККАУНТ" icon="person-circle-outline" onPress={() => navigation.navigate('Profile')} />}
      />

      <Pill text="ПОДБОР РЕЦЕПТОВ" variant="greenSoft" />
      <Text style={styles.title}>Выбери продукты</Text>
      <Text style={styles.lead}>Отметь, что есть дома. По этим продуктам подберём рецепты.</Text>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Продукты</Text>
        <Pill text={selected.length + ' ВЫБРАНО'} variant="blue" />
      </View>

      <View style={styles.hintRow}>
        <Text style={styles.hint}>Листай вбок, чтобы увидеть все {all.length} продуктов</Text>
        <Ionicons name="swap-horizontal" size={15} color={colors.TEXT_MUTED} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.grid} contentContainerStyle={{ paddingRight: 24 }}>
        {columns.map((column, columnIndex) => (
          <View key={'column-' + columnIndex}>
            {column.map((product, rowIndex) => (
              <ProductCard
                key={product.id}
                product={product}
                index={columnIndex * 2 + rowIndex}
                selected={selected.includes(product.id)}
                onPress={() => toggleProduct(product.id)}
              />
            ))}
          </View>
        ))}
      </ScrollView>

      <Text style={styles.fieldLabel}>Добавь свой продукт</Text>
      <View style={styles.addRow}>
        <TextField
          value={customName}
          onChangeText={setCustomName}
          placeholder="Например, брокколи"
          autoCapitalize="sentences"
          style={{ flex: 1, marginBottom: 0 }}
        />
        <Button title="Добавить" variant="soft" icon={null} disabled={!customName.trim()} onPress={addCustom} />
      </View>

      {user ? <Text style={styles.accountHint}>Аккаунт: {user.name}</Text> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.h1, color: colors.TEXT, marginTop: 12, marginBottom: 8 },
  lead: { ...typography.body, color: colors.TEXT_MUTED, lineHeight: 20, marginBottom: 24 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { ...typography.h3, color: colors.TEXT },
  hintRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  hint: { ...typography.caption, color: colors.TEXT_MUTED },
  grid: { marginTop: 14, marginBottom: 16, marginHorizontal: -24, paddingLeft: 24 },
  fieldLabel: { ...typography.caption, color: colors.TEXT, marginBottom: 8 },
  addRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  selectedLine: { ...typography.caption, color: colors.TEXT_MUTED },
  accountHint: { ...typography.caption, color: colors.TEXT_MUTED, marginTop: 16 },
});

const fs = require('fs');
const path = require('path');

const root = __dirname;

const files = {
'constants/colors.js': `export const colors = {
  BACKGROUND: '#FBF8F0',
  MINT: '#E1F2CE',
  GREEN: '#CDE8B4',
  GREEN_SOFT: '#EAF4DC',
  GREEN_DEEP: '#33512A',
  GREEN_ACTION: '#7DBB6C',
  ORANGE: '#F2A65A',
  ORANGE_SOFT: '#FBE7CD',
  BLUE: '#3FA9E0',
  BLUE_SOFT: '#DFF1FB',
  SURFACE: '#FFFFFF',
  CARD_MUTED: '#F3F0E4',
  TEXT: '#26321F',
  TEXT_MUTED: '#8A9179',
  BORDER: '#E7E1D2',
  DANGER: '#C4553B',
  DANGER_SOFT: '#F9E4DC',
  WHITE: '#FFFFFF',
  SCRIM: 'rgba(38, 50, 31, 0.4)',
};
`,

'constants/theme.js': `export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 10, md: 12, lg: 16, xl: 24, pill: 999 };

export const typography = {
  h1: { fontSize: 30, fontWeight: '800', letterSpacing: -0.6 },
  h2: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  h3: { fontSize: 16, fontWeight: '700' },
  body: { fontSize: 14, fontWeight: '400' },
  bodyMedium: { fontSize: 14, fontWeight: '500' },
  caption: { fontSize: 12, fontWeight: '500' },
  label: { fontSize: 10, fontWeight: '700', letterSpacing: 0.9, textTransform: 'uppercase' },
};

export const shadows = {
  card: { shadowColor: '#26321F', shadowOpacity: 0.06, shadowOffset: { width: 0, height: 2 }, shadowRadius: 8, elevation: 2 },
  modal: { shadowColor: '#26321F', shadowOpacity: 0.18, shadowOffset: { width: 0, height: -6 }, shadowRadius: 24, elevation: 16 },
};

export const plural = (n, forms) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return forms[0];
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return forms[1];
  return forms[2];
};
`,

'constants/products.js': `export const PRODUCTS = [
  { id: 'eggs', name: 'Яйца', emoji: '🥚' },
  { id: 'tomatoes', name: 'Помидоры', emoji: '🍅' },
  { id: 'cheese', name: 'Сыр', emoji: '🧀' },
  { id: 'cucumbers', name: 'Огурцы', emoji: '🥒' },
  { id: 'potato', name: 'Картофель', emoji: '🥔' },
  { id: 'chicken', name: 'Курица', emoji: '🍗' },
  { id: 'milk', name: 'Молоко', emoji: '🥛' },
  { id: 'bread', name: 'Хлеб', emoji: '🍞' },
  { id: 'onion', name: 'Лук', emoji: '🧅' },
  { id: 'garlic', name: 'Чеснок', emoji: '🧄' },
  { id: 'carrot', name: 'Морковь', emoji: '🥕' },
  { id: 'greens', name: 'Зелень', emoji: '🌿' },
];

export const DEFAULT_SELECTED = ['eggs', 'tomatoes', 'cheese'];

export const SEED_NOTES = [
  { id: 'seed-1', title: 'Купить на неделю', text: 'Яйца, творог, зелень' },
  { id: 'seed-2', title: 'Идея для ужина', text: 'Омлет с сыром и томатами' },
];
`,

'constants/recipes.js': `export const RECIPES = [
  {
    id: 'r1', title: 'Омлет с сыром и томатами', emoji: '🍳', time: '15 мин', difficulty: 'Легко',
    products: ['eggs', 'cheese', 'tomatoes'],
    description: 'Пышный омлет с сочными помидорами и золотистой сырной корочкой.',
    steps: [
      'Взбейте яйца с щепоткой соли до однородности.',
      'Нарежьте помидоры кружками, сыр натрите.',
      'Обжарьте помидоры на сковороде 2 минуты.',
      'Влейте яйца, посыпьте сыром и готовьте под крышкой 5-7 минут.',
    ],
  },
  {
    id: 'r2', title: 'Салат из огурцов и зелени', emoji: '🥗', time: '10 мин', difficulty: 'Легко',
    products: ['cucumbers', 'greens', 'onion'],
    description: 'Лёгкий хрустящий салат с тонким луком и свежей зеленью.',
    steps: [
      'Нарежьте огурцы тонкими слайсами.',
      'Лук нарежьте перьями, зелень порубите.',
      'Смешайте, посолите и заправьте маслом.',
    ],
  },
  {
    id: 'r3', title: 'Курица с картофелем в духовке', emoji: '🍗', time: '50 мин', difficulty: 'Средне',
    products: ['chicken', 'potato', 'garlic'],
    description: 'Сытное блюдо из духовки с чесночным ароматом и румяной корочкой.',
    steps: [
      'Разогрейте духовку до 200 градусов.',
      'Картофель нарежьте дольками, курицу порционными кусками.',
      'Смешайте с маслом, измельчённым чесноком, солью и перцем.',
      'Запекайте 40-45 минут до золотистой корочки.',
    ],
  },
  {
    id: 'r4', title: 'Сырные гренки', emoji: '🧀', time: '10 мин', difficulty: 'Легко',
    products: ['bread', 'cheese', 'eggs'],
    description: 'Хрустящие гренки в яичной пропитке под расплавленным сыром.',
    steps: [
      'Взбейте яйцо с щепоткой соли.',
      'Обмакните ломтики хлеба в яйцо.',
      'Обжарьте до румяности с двух сторон.',
      'Посыпьте тёртым сыром и дайте ему расплавиться.',
    ],
  },
  {
    id: 'r5', title: 'Куриный суп с морковью', emoji: '🍲', time: '40 мин', difficulty: 'Средне',
    products: ['chicken', 'carrot', 'potato', 'onion'],
    description: 'Домашний прозрачный бульон с овощами и нежной курицей.',
    steps: [
      'Сварите бульон из курицы, 25 минут.',
      'Добавьте картофель кубиками.',
      'Обжарьте лук с морковью и добавьте в суп.',
      'Варите ещё 10 минут, посолите по вкусу.',
    ],
  },
  {
    id: 'r6', title: 'Яичница с зеленью', emoji: '🥚', time: '8 мин', difficulty: 'Легко',
    products: ['eggs', 'greens'],
    description: 'Самый быстрый завтрак: яйца, зелень и горячая сковорода.',
    steps: [
      'Разогрейте сковороду с маслом.',
      'Аккуратно разбейте яйца, не повредив желток.',
      'Посыпьте рубленой зеленью и готовьте 4 минуты.',
    ],
  },
  {
    id: 'r7', title: 'Молочный коктейль с хлебом', emoji: '🥛', time: '5 мин', difficulty: 'Легко',
    products: ['milk', 'bread'],
    description: 'Нежный домашний коктейль по-крестьянски.',
    steps: [
      'Размочите мякиш хлеба в молоке.',
      'Взбейте блендером до однородности.',
      'Охладите 10 минут и подавайте.',
    ],
  },
];
`,

'api/recipesApi.js': `import { RECIPES } from '../constants/recipes';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function findRecipesByProducts(ids) {
  await delay(450);
  return RECIPES.map((recipe) => {
    const have = recipe.products.filter((p) => ids.includes(p));
    const missing = recipe.products.filter((p) => !ids.includes(p));
    return { ...recipe, have, missing, score: have.length / recipe.products.length };
  })
    .filter((recipe) => recipe.have.length > 0)
    .sort((a, b) => b.score - a.score || a.missing.length - b.missing.length);
}

export async function getRecipeById(id) {
  await delay(250);
  const recipe = RECIPES.find((r) => r.id === id);
  if (!recipe) throw new Error('Рецепт не найден');
  return recipe;
}
`,

'store/storage.js': `const memory = new Map();

const webStorage = (() => {
  try {
    const store = typeof globalThis !== 'undefined' ? globalThis.localStorage : null;
    if (!store) return null;
    const probe = '__kitchen_probe__';
    store.setItem(probe, '1');
    store.removeItem(probe);
    return store;
  } catch (e) {
    return null;
  }
})();

export async function readJSON(key) {
  try {
    const raw = webStorage ? webStorage.getItem(key) : memory.get(key) || null;
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export async function writeJSON(key, value) {
  try {
    const raw = JSON.stringify(value);
    if (webStorage) webStorage.setItem(key, raw);
    else memory.set(key, raw);
  } catch (e) {
    return false;
  }
  return true;
}
`,

'store/fridgeStore.js': `import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { DEFAULT_SELECTED, SEED_NOTES } from '../constants/products';
import { readJSON, writeJSON } from './storage';

const STORAGE_KEY = 'kitchen-home-v1';
const AppContext = createContext(null);

const initialState = {
  hydrated: false,
  user: null,
  selected: DEFAULT_SELECTED,
  custom: [],
  notes: [],
  remind: true,
};

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true };

    case 'LOGIN':
      return {
        ...state,
        user: action.user,
        notes: state.notes.length ? state.notes : SEED_NOTES,
        selected: state.selected.length ? state.selected : DEFAULT_SELECTED,
      };

    case 'LOGOUT':
      return { ...state, user: null };

    case 'TOGGLE_PRODUCT':
      return {
        ...state,
        selected: state.selected.includes(action.id)
          ? state.selected.filter((id) => id !== action.id)
          : [...state.selected, action.id],
      };

    case 'ADD_CUSTOM': {
      const name = String(action.name).trim();
      if (!name) return state;
      if (state.custom.some((c) => c.name.toLowerCase() === name.toLowerCase())) return state;
      const item = { id: 'custom-' + Date.now(), name, emoji: '🧺' };
      return { ...state, custom: [...state.custom, item], selected: [...state.selected, item.id] };
    }

    case 'CONSUME_PRODUCTS':
      return { ...state, selected: state.selected.filter((id) => !action.ids.includes(id)) };

    case 'ADD_NOTE':
      return {
        ...state,
        notes: [{ id: 'note-' + Date.now(), title: action.title, text: action.text }, ...state.notes],
      };

    case 'UPDATE_NOTE':
      return { ...state, notes: state.notes.map((n) => (n.id === action.note.id ? action.note : n)) };

    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter((n) => n.id !== action.id) };

    case 'SET_REMIND':
      return { ...state, remind: action.value };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await readJSON(STORAGE_KEY);
      if (mounted) dispatch({ type: 'HYDRATE', payload: saved || {} });
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    const { hydrated, ...persisted } = state;
    writeJSON(STORAGE_KEY, persisted);
  }, [state]);

  const value = useMemo(() => ({
    ...state,
    login: (user) => dispatch({ type: 'LOGIN', user }),
    logout: () => dispatch({ type: 'LOGOUT' }),
    toggleProduct: (id) => dispatch({ type: 'TOGGLE_PRODUCT', id }),
    addCustomProduct: (name) => dispatch({ type: 'ADD_CUSTOM', name }),
    consumeProducts: (ids) => dispatch({ type: 'CONSUME_PRODUCTS', ids }),
    addNote: (title, text) => dispatch({ type: 'ADD_NOTE', title, text }),
    updateNote: (note) => dispatch({ type: 'UPDATE_NOTE', note }),
    deleteNote: (id) => dispatch({ type: 'DELETE_NOTE', id }),
    setRemind: (value) => dispatch({ type: 'SET_REMIND', value }),
  }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore должен вызываться внутри AppProvider');
  return context;
}
`,

'components/Button.js': `import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius } from '../constants/theme';

const VARIANTS = {
  primary: { bg: colors.ORANGE, fg: colors.TEXT },
  soft: { bg: colors.CARD_MUTED, fg: colors.TEXT },
  green: { bg: colors.GREEN_ACTION, fg: colors.WHITE },
  danger: { bg: colors.DANGER_SOFT, fg: colors.DANGER },
};

export default function Button({ title, onPress, variant = 'primary', icon = 'arrow-forward', loading = false, disabled = false, style }) {
  const theme = VARIANTS[variant] || VARIANTS.primary;
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
      onPress={onPress}
      disabled={inactive}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: theme.bg },
        pressed && !inactive && styles.pressed,
        inactive && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={theme.fg} />
      ) : (
        <>
          <Text style={[styles.text, { color: theme.fg }]} numberOfLines={1}>{title}</Text>
          {icon ? <Ionicons name={icon} size={18} color={theme.fg} /> : null}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 52, paddingHorizontal: 20, paddingVertical: 14, borderRadius: radius.md },
  pressed: { opacity: 0.86, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.45 },
  text: { fontSize: 15, fontWeight: '700', flexShrink: 1 },
});
`,

'components/Pill.js': `import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';

const VARIANTS = {
  white: { bg: colors.SURFACE, fg: colors.TEXT, border: colors.BORDER },
  green: { bg: colors.GREEN, fg: colors.GREEN_DEEP, border: colors.GREEN },
  greenSoft: { bg: colors.GREEN_SOFT, fg: colors.GREEN_DEEP, border: colors.GREEN_SOFT },
  blue: { bg: colors.BLUE, fg: colors.WHITE, border: colors.BLUE },
};

export default function Pill({ text, variant = 'white', icon, onPress, style }) {
  const theme = VARIANTS[variant] || VARIANTS.white;
  const content = (
    <>
      {icon ? <Ionicons name={icon} size={12} color={theme.fg} /> : null}
      <Text style={[styles.text, { color: theme.fg }]} numberOfLines={1}>{text}</Text>
    </>
  );
  const base = [styles.pill, { backgroundColor: theme.bg, borderColor: theme.border }, style];

  if (onPress) {
    return (
      <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [base, pressed && { opacity: 0.8 }]}>
        {content}
      </Pressable>
    );
  }
  return <View style={base}>{content}</View>;
}

const styles = StyleSheet.create({
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: radius.pill, borderWidth: 1, alignSelf: 'flex-start' },
  text: { ...typography.label },
});
`,

'components/TextField.js': `import React, { useState } from 'react';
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
`,

'components/FridgeArt.js': `import React from 'react';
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
`,

'components/ScreenHeader.js': `import React from 'react';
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
`,

'components/Screen.js': `import React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';

export default function Screen({ children, background = colors.BACKGROUND, scroll = true, footer, padded = true }) {
  const content = padded ? styles.padded : null;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: background }]} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll ? (
          <ScrollView
            style={styles.flex}
            contentContainerStyle={[content, styles.scrollContent]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.flex, content]}>{children}</View>
        )}
        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  padded: { paddingHorizontal: 24 },
  scrollContent: { paddingTop: 8, paddingBottom: 24 },
  footer: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 16 },
});
`,

'components/ProductCard.js': `import React, { useEffect, useRef } from 'react';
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
`,

'components/RowCard.js': `import React from 'react';
import { View, Text, Pressable, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';

export default function RowCard({ icon, title, subtitle, right = 'chevron', value, onSwitch, onPress }) {
  const body = (
    <>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={17} color={colors.TEXT} />
      </View>
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {right === 'chevron' ? <Ionicons name="chevron-forward" size={18} color={colors.TEXT_MUTED} /> : null}
      {right === 'switch' ? (
        <Switch
          value={value}
          onValueChange={onSwitch}
          trackColor={{ false: colors.BORDER, true: colors.GREEN_ACTION }}
          thumbColor={colors.WHITE}
          ios_backgroundColor={colors.BORDER}
        />
      ) : null}
    </>
  );

  if (onPress) {
    return (
      <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.row, pressed && { opacity: 0.85 }]}>
        {body}
      </Pressable>
    );
  }
  return <View style={styles.row}>{body}</View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.md, padding: 14, marginBottom: 10 },
  iconBox: { width: 34, height: 34, borderRadius: radius.sm, backgroundColor: colors.GREEN_SOFT, alignItems: 'center', justifyContent: 'center' },
  texts: { flex: 1 },
  title: { ...typography.bodyMedium, color: colors.TEXT },
  subtitle: { ...typography.caption, color: colors.TEXT_MUTED, marginTop: 2 },
});
`,

'components/RecipeCard.js': `import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { radius, typography, shadows } from '../constants/theme';
import Pill from './Pill';

export default function RecipeCard({ recipe, onPress }) {
  const complete = recipe.missing.length === 0;

  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.card, shadows.card, pressed && { opacity: 0.9 }]}>
      <View style={styles.tile}>
        <Text style={styles.emoji}>{recipe.emoji}</Text>
      </View>
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={2}>{recipe.title}</Text>
        <Text style={styles.meta}>{recipe.time} · {recipe.difficulty}</Text>
      </View>
      <Pill text={complete ? 'ВСЁ ДОМА' : 'НЕ ХВАТАЕТ ' + recipe.missing.length} variant={complete ? 'green' : 'blue'} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.lg, padding: 14, marginBottom: 10 },
  tile: { width: 46, height: 46, borderRadius: radius.md, backgroundColor: colors.GREEN_SOFT, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 23 },
  texts: { flex: 1 },
  title: { ...typography.h3, color: colors.TEXT },
  meta: { ...typography.caption, color: colors.TEXT_MUTED, marginTop: 3 },
});
`,

'components/SkeletonCard.js': `import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { colors } from '../constants/colors';
import { radius } from '../constants/theme';

export default function SkeletonCard() {
  const pulse = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 650, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.45, duration: 650, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <Animated.View style={[styles.card, { opacity: pulse }]}>
      <View style={styles.tile} />
      <View style={styles.lines}>
        <View style={[styles.line, { width: '78%' }]} />
        <View style={[styles.line, { width: '46%' }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.SURFACE, borderWidth: 1, borderColor: colors.BORDER, borderRadius: radius.lg, padding: 14, marginBottom: 10 },
  tile: { width: 46, height: 46, borderRadius: radius.md, backgroundColor: colors.CARD_MUTED },
  lines: { flex: 1, gap: 8 },
  line: { height: 12, borderRadius: 6, backgroundColor: colors.CARD_MUTED },
});
`,

'components/EmptyState.js': `import React from 'react';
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
`,

'screens/StartScreen.js': `import React, { useEffect, useRef } from 'react';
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
`,

'screens/LoginScreen.js': `import React, { useState } from 'react';
import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import TextField from '../components/TextField';
import Button from '../components/Button';
import FridgeArt from '../components/FridgeArt';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';
import { useAppStore } from '../store/fridgeStore';

const isEmail = (value) => {
  const v = String(value || '').trim();
  const at = v.indexOf('@');
  if (at < 1) return false;
  const dot = v.indexOf('.', at);
  return dot > at + 1 && dot < v.length - 1 && v.indexOf(' ') === -1;
};

export default function LoginScreen({ navigation }) {
  const { login } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const submit = () => {
    const next = {};
    if (!isEmail(email)) next.email = 'Введите корректную почту';
    if (!password) next.password = 'Введите пароль';
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      login({ name: email.trim().split('@')[0], email: email.trim() });
      navigation.reset({ index: 0, routes: [{ name: 'Products' }] });
    }, 500);
  };

  const restore = () => {
    if (!isEmail(email)) {
      setErrors({ email: 'Укажите почту - пришлём ссылку для сброса' });
      return;
    }
    Alert.alert('Письмо отправлено', 'Ссылка для сброса пароля ушла на ' + email.trim() + '.');
  };

  return (
    <Screen footer={<Button title="Войти" loading={busy} onPress={submit} />}>
      <ScreenHeader step="02 / 04" onBack={() => navigation.goBack()} />

      <View style={styles.banner}>
        <View style={styles.bannerText}>
          <Text style={styles.bannerLabel}>КУХНЯ ДОМА</Text>
          <Text style={styles.bannerCopy}>Твои рецепты и заметки всегда под рукой</Text>
        </View>
        <FridgeArt size={56} />
      </View>

      <Text style={styles.title}>С возвращением!</Text>
      <Text style={styles.lead}>Войди, чтобы продолжить с того места, где остановился.</Text>

      <View style={styles.form}>
        <TextField label="Электронная почта" value={email} onChangeText={setEmail} placeholder="name@example.com" icon="mail-outline" keyboardType="email-address" error={errors.email} />
        <TextField label="Пароль" value={password} onChangeText={setPassword} placeholder="Введи пароль" secure error={errors.password} />
        <Pressable onPress={restore} hitSlop={8} style={styles.linkWrap}>
          <Text style={styles.link}>Забыли пароль?</Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>
        Нет аккаунта?{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('Register')}>Зарегистрироваться</Text>
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.GREEN, borderRadius: radius.lg, padding: 16, marginBottom: 24 },
  bannerText: { flex: 1 },
  bannerLabel: { ...typography.label, color: colors.GREEN_DEEP, marginBottom: 5 },
  bannerCopy: { ...typography.bodyMedium, color: colors.TEXT, lineHeight: 19 },
  title: { ...typography.h1, color: colors.TEXT, marginBottom: 8 },
  lead: { ...typography.body, color: colors.TEXT_MUTED, lineHeight: 20 },
  form: { marginTop: 24 },
  linkWrap: { alignSelf: 'flex-start' },
  link: { ...typography.bodyMedium, color: colors.GREEN_ACTION, textDecorationLine: 'underline' },
  footer: { ...typography.caption, color: colors.TEXT_MUTED, textAlign: 'center', marginTop: 20 },
});
`,

'screens/RegisterScreen.js': `import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import TextField from '../components/TextField';
import Button from '../components/Button';
import FridgeArt from '../components/FridgeArt';
import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';
import { useAppStore } from '../store/fridgeStore';

const isEmail = (value) => {
  const v = String(value || '').trim();
  const at = v.indexOf('@');
  if (at < 1) return false;
  const dot = v.indexOf('.', at);
  return dot > at + 1 && dot < v.length - 1 && v.indexOf(' ') === -1;
};

export default function RegisterScreen({ navigation }) {
  const { login } = useAppStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const submit = () => {
    const next = {};
    if (!name.trim()) next.name = 'Напиши, как к тебе обращаться';
    if (!isEmail(email)) next.email = 'Введите корректную почту';
    if (password.length < 8) next.password = 'Минимум 8 символов';
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      login({ name: name.trim(), email: email.trim() });
      navigation.reset({ index: 0, routes: [{ name: 'Products' }] });
    }, 500);
  };

  return (
    <Screen footer={<Button title="Создать аккаунт" loading={busy} onPress={submit} />}>
      <ScreenHeader step="03 / 04" onBack={() => navigation.goBack()} />

      <View style={styles.banner}>
        <View style={styles.bannerText}>
          <Text style={styles.bannerLabel}>КУХНЯ ДОМА</Text>
          <Text style={styles.bannerCopy}>Идеи для ужина и списки покупок в одном месте</Text>
        </View>
        <FridgeArt size={56} />
      </View>

      <Text style={styles.title}>Регистрация</Text>
      <Text style={styles.lead}>Создай аккаунт, чтобы сохранять заметки и рецепты.</Text>

      <View style={styles.form}>
        <TextField label="Имя" value={name} onChangeText={setName} placeholder="Как к тебе обращаться" icon="person-outline" autoCapitalize="words" error={errors.name} />
        <TextField label="Электронная почта" value={email} onChangeText={setEmail} placeholder="name@example.com" icon="mail-outline" keyboardType="email-address" error={errors.email} />
        <TextField label="Пароль" value={password} onChangeText={setPassword} placeholder="Минимум 8 символов" secure error={errors.password} />
      </View>

      <Text style={styles.footer}>
        Уже есть аккаунт?{' '}
        <Text style={styles.link} onPress={() => navigation.goBack()}>Войти</Text>
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.GREEN, borderRadius: radius.lg, padding: 16, marginBottom: 24 },
  bannerText: { flex: 1 },
  bannerLabel: { ...typography.label, color: colors.GREEN_DEEP, marginBottom: 5 },
  bannerCopy: { ...typography.bodyMedium, color: colors.TEXT, lineHeight: 19 },
  title: { ...typography.h1, color: colors.TEXT, marginBottom: 8 },
  lead: { ...typography.body, color: colors.TEXT_MUTED, lineHeight: 20 },
  form: { marginTop: 24 },
  footer: { ...typography.caption, color: colors.TEXT_MUTED, textAlign: 'center', marginTop: 12 },
  link: { ...typography.bodyMedium, color: colors.GREEN_ACTION, textDecorationLine: 'underline' },
});
`,

'screens/ProductsScreen.js': `import React, { useMemo, useState } from 'react';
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
`,

'screens/RecipesScreen.js': `import React, { useCallback, useEffect, useState } from 'react';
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
`,

'screens/RecipeDetailScreen.js': `import React, { useCallback, useEffect, useState } from 'react';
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
`,

'screens/ProfileScreen.js': `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import Pill from '../components/Pill';
import RowCard from '../components/RowCard';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { colors } from '../constants/colors';
import { radius, typography, plural } from '../constants/theme';
import { useAppStore } from '../store/fridgeStore';

export default function ProfileScreen({ navigation }) {
  const { user, notes } = useAppStore();

  return (
    <Screen footer={<Button title="Новая заметка" icon="add" onPress={() => navigation.navigate('NoteModal')} />}>
      <ScreenHeader backLabel="ПРОДУКТЫ" onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />

      <Text style={styles.title}>Профиль</Text>
      <Text style={styles.lead}>Твои настройки и кухонные заметки.</Text>

      <View style={styles.account}>
        <View style={{ flex: 1 }}>
          <Text style={styles.accountLabel}>АККАУНТ</Text>
          <Text style={styles.accountName}>{user ? user.name : 'Гость'}</Text>
          <Text style={styles.accountEmail}>{user ? user.email : 'name@example.com'}</Text>
        </View>
        <View style={styles.avatar}>
          <Ionicons name="person" size={26} color={colors.GREEN_DEEP} />
        </View>
      </View>

      <Text style={styles.section}>ЛИЧНОЕ</Text>
      <RowCard icon="options-outline" title="Настройки" subtitle="Аккаунт и уведомления" onPress={() => navigation.navigate('Settings')} />

      <View style={styles.notesHeader}>
        <Text style={styles.notesTitle}>Мои заметки</Text>
        <Pill text={notes.length + ' ' + plural(notes.length, ['ЗАМЕТКА', 'ЗАМЕТКИ', 'ЗАМЕТОК'])} variant="blue" />
      </View>

      {notes.length ? (
        notes.map((note) => (
          <RowCard
            key={note.id}
            icon="document-text-outline"
            title={note.title}
            subtitle={note.text || 'Без текста'}
            onPress={() => navigation.navigate('NoteModal', { noteId: note.id })}
          />
        ))
      ) : (
        <EmptyState
          icon="document-text-outline"
          title="Заметок пока нет"
          text="Запиши идею для ужина или список покупок."
          actionTitle="Создать заметку"
          onAction={() => navigation.navigate('NoteModal')}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.h1, color: colors.TEXT, marginBottom: 8 },
  lead: { ...typography.body, color: colors.TEXT_MUTED, lineHeight: 20, marginBottom: 20 },
  account: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.GREEN, borderRadius: radius.lg, padding: 16, marginBottom: 24 },
  accountLabel: { ...typography.label, color: colors.GREEN_DEEP, marginBottom: 4 },
  accountName: { ...typography.h2, color: colors.TEXT },
  accountEmail: { ...typography.caption, color: colors.GREEN_DEEP, marginTop: 2, opacity: 0.8 },
  avatar: { width: 54, height: 54, borderRadius: 27, backgroundColor: colors.SURFACE, alignItems: 'center', justifyContent: 'center' },
  section: { ...typography.label, color: colors.TEXT_MUTED, marginBottom: 10 },
  notesHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, marginBottom: 12 },
  notesTitle: { ...typography.h3, color: colors.TEXT },
});
`,

'screens/SettingsScreen.js': `import React from 'react';
import { Text, StyleSheet, Alert } from 'react-native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import Pill from '../components/Pill';
import RowCard from '../components/RowCard';
import Button from '../components/Button';
import { colors } from '../constants/colors';
import { typography } from '../constants/theme';
import { useAppStore } from '../store/fridgeStore';

export default function SettingsScreen({ navigation }) {
  const { user, remind, setRemind, logout } = useAppStore();
  const email = user ? user.email : 'name@example.com';

  const handleLogout = () => {
    Alert.alert('Выйти из аккаунта?', 'Продукты и заметки сохранятся на устройстве.', [
      { text: 'Отмена', style: 'cancel' },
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

  return (
    <Screen footer={<Button title="Выйти из аккаунта" variant="danger" icon="log-out-outline" onPress={handleLogout} />}>
      <ScreenHeader backLabel="ПРОФИЛЬ" onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />

      <Pill text="ЛИЧНОЕ" variant="greenSoft" />
      <Text style={styles.title}>Настройки</Text>
      <Text style={styles.lead}>Управляй аккаунтом и выбирай, какие напоминания получать.</Text>

      <Text style={styles.section}>АККАУНТ</Text>
      <RowCard icon="mail-outline" title="Электронная почта" subtitle={email} onPress={() => Alert.alert('Электронная почта', 'Текущий адрес: ' + email)} />
      <RowCard icon="lock-closed-outline" title="Изменить пароль" onPress={() => Alert.alert('Смена пароля', 'Ссылка для смены пароля отправлена на ' + email + '.')} />

      <Text style={styles.section}>УВЕДОМЛЕНИЯ</Text>
      <RowCard
        icon="notifications-outline"
        title="Напоминать об ужине"
        subtitle="Подсказка, если ещё не выбрала рецепт"
        right="switch"
        value={remind}
        onSwitch={setRemind}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.h1, color: colors.TEXT, marginTop: 12, marginBottom: 8 },
  lead: { ...typography.body, color: colors.TEXT_MUTED, lineHeight: 20, marginBottom: 24 },
  section: { ...typography.label, color: colors.TEXT_MUTED, marginTop: 8, marginBottom: 10 },
});
`,

'screens/NoteModalScreen.js': `import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TextField from '../components/TextField';
import Button from '../components/Button';
import { colors } from '../constants/colors';
import { radius, typography, shadows } from '../constants/theme';
import { useAppStore } from '../store/fridgeStore';

export default function NoteModalScreen({ route, navigation }) {
  const { notes, addNote, updateNote, deleteNote } = useAppStore();
  const noteId = route.params ? route.params.noteId : null;
  const editing = notes.find((n) => n.id === noteId);
  const [title, setTitle] = useState(editing ? editing.title : '');
  const [text, setText] = useState(editing ? editing.text : '');
  const canSave = title.trim().length > 0;

  const save = () => {
    if (editing) updateNote({ ...editing, title: title.trim(), text: text.trim() });
    else addNote(title.trim(), text.trim());
    navigation.goBack();
  };

  const remove = () => {
    deleteNote(editing.id);
    navigation.goBack();
  };

  return (
    <View style={styles.root}>
      <Pressable style={styles.scrim} onPress={() => navigation.goBack()} accessibilityLabel="Закрыть" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <SafeAreaView edges={['bottom']} style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>{editing ? 'Заметка' : 'Новая заметка'}</Text>
          <Text style={styles.lead}>Запиши идею для ужина или список покупок.</Text>

          <View style={{ marginTop: 16 }}>
            <TextField label="Заголовок" value={title} onChangeText={setTitle} placeholder="Например, Купить на неделю" autoCapitalize="sentences" />
            <TextField label="Текст заметки" value={text} onChangeText={setText} placeholder="Напиши, что хочешь запомнить" multiline autoCapitalize="sentences" />
          </View>

          <View style={styles.actions}>
            <Button title="Отмена" variant="soft" icon={null} onPress={() => navigation.goBack()} style={{ flex: 1 }} />
            <Button title="Сохранить" variant="green" icon={null} disabled={!canSave} onPress={save} style={{ flex: 1 }} />
          </View>

          {editing ? (
            <Pressable onPress={remove} hitSlop={8} style={styles.deleteWrap}>
              <Text style={styles.delete}>Удалить заметку</Text>
            </Pressable>
          ) : null}
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.SCRIM },
  sheet: { backgroundColor: colors.BACKGROUND, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, paddingHorizontal: 24, paddingTop: 12, paddingBottom: 20, ...shadows.modal },
  handle: { width: 44, height: 4, borderRadius: 2, backgroundColor: colors.BORDER, alignSelf: 'center', marginBottom: 16 },
  title: { ...typography.h2, color: colors.TEXT, marginBottom: 6 },
  lead: { ...typography.body, color: colors.TEXT_MUTED, lineHeight: 20 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 4 },
  deleteWrap: { alignSelf: 'center', marginTop: 14 },
  delete: { ...typography.caption, color: colors.DANGER, textDecorationLine: 'underline' },
});
`,

'navigation/RootNavigator.js': `import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../constants/colors';
import { useAppStore } from '../store/fridgeStore';
import StartScreen from '../screens/StartScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ProductsScreen from '../screens/ProductsScreen';
import RecipesScreen from '../screens/RecipesScreen';
import RecipeDetailScreen from '../screens/RecipeDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NoteModalScreen from '../screens/NoteModalScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { hydrated, user } = useAppStore();

  if (!hydrated) return <View style={{ flex: 1, backgroundColor: colors.MINT }} />;

  return (
    <Stack.Navigator
      initialRouteName={user ? 'Products' : 'Start'}
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: colors.BACKGROUND },
      }}
    >
      <Stack.Screen name="Start" component={StartScreen} options={{ contentStyle: { backgroundColor: colors.MINT } }} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Products" component={ProductsScreen} />
      <Stack.Screen name="Recipes" component={RecipesScreen} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen
        name="NoteModal"
        component={NoteModalScreen}
        options={{ presentation: 'transparentModal', animation: 'slide_from_bottom', contentStyle: { backgroundColor: 'transparent' } }}
      />
    </Stack.Navigator>
  );
}
`,

'App.js': `import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './navigation/RootNavigator';
import { AppProvider } from './store/fridgeStore';
import { colors } from './constants/colors';

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.GREEN_ACTION,
    background: colors.BACKGROUND,
    card: colors.SURFACE,
    text: colors.TEXT,
    border: colors.BORDER,
    notification: colors.ORANGE,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer theme={AppTheme}>
          <StatusBar style="dark" />
          <RootNavigator />
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
`,

'index.js': `import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);
`,
};

const stale = [
  'navigation/MainTabNavigator.jsx',
  'screens/HomeScreen.js',
  'screens/SearchScreen.js',
  'screens/FridgeScreen.js',
  'screens/FavoritesScreen.js',
  'components/ScreenPlaceholder.js',
  'components/ErrorBoundary.js',
  'AppNavigator.js',
];

let written = 0;
Object.keys(files).forEach((rel) => {
  const target = path.join(root, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, files[rel], 'utf8');
  written += 1;
  console.log('created  ' + rel);
});

stale.forEach((rel) => {
  const target = path.join(root, rel);
  if (fs.existsSync(target)) {
    fs.unlinkSync(target);
    console.log('removed  ' + rel);
  }
});

console.log('');
console.log('Готово: ' + written + ' файлов записано в ' + root);
console.log('Дальше: npx.cmd expo start -c --localhost');
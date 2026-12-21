import React, { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, Pressable, TextInput, ScrollView, Switch, Alert,
  KeyboardAvoidingView, Platform, ActivityIndicator, Animated, Easing,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

/* ─────────────────────────  ДИЗАЙН-ТОКЕНЫ  ───────────────────────── */

const C = {
  bg: '#FBF8F0', mint: '#E1F2CE', green: '#CDE8B4', greenSoft: '#EAF4DC',
  greenDeep: '#33512A', greenAction: '#7DBB6C', orange: '#F2A65A',
  blue: '#3FA9E0', surface: '#FFFFFF', cardMuted: '#F3F0E4',
  text: '#26321F', muted: '#8A9179', border: '#E7E1D2',
  danger: '#C4553B', dangerSoft: '#F9E4DC', white: '#FFFFFF',
  scrim: 'rgba(38,50,31,0.4)',
};

const T = {
  h1: { fontSize: 30, fontWeight: '800', letterSpacing: -0.6 },
  h2: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  h3: { fontSize: 16, fontWeight: '700' },
  body: { fontSize: 14, fontWeight: '400' },
  medium: { fontSize: 14, fontWeight: '500' },
  caption: { fontSize: 12, fontWeight: '500' },
  label: { fontSize: 10, fontWeight: '700', letterSpacing: 0.9, textTransform: 'uppercase' },
};

const R = { sm: 10, md: 12, lg: 16, xl: 24, pill: 999 };
const SHADOW = { shadowColor: '#26321F', shadowOpacity: 0.06, shadowOffset: { width: 0, height: 2 }, shadowRadius: 8, elevation: 2 };

const plural = (n, f) => {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return f[0];
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return f[1];
  return f[2];
};

const isEmail = (value) => {
  const v = String(value || '').trim();
  const at = v.indexOf('@');
  if (at < 1) return false;
  const dot = v.indexOf('.', at);
  return dot > at + 1 && dot < v.length - 1 && v.indexOf(' ') === -1;
};

/* ─────────────────────────  ДАННЫЕ  ───────────────────────── */

const PRODUCTS = [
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

const RECIPES = [
  { id: 'r1', title: 'Омлет с сыром и томатами', emoji: '🍳', time: '15 мин', level: 'Легко',
    products: ['eggs', 'cheese', 'tomatoes'],
    desc: 'Пышный омлет с сочными помидорами и золотистой сырной корочкой.',
    steps: ['Взбейте яйца с щепоткой соли до однородности.', 'Нарежьте помидоры кружками, сыр натрите.', 'Обжарьте помидоры на сковороде 2 минуты.', 'Влейте яйца, посыпьте сыром и готовьте под крышкой 5–7 минут.'] },
  { id: 'r2', title: 'Салат из огурцов и зелени', emoji: '🥗', time: '10 мин', level: 'Легко',
    products: ['cucumbers', 'greens', 'onion'],
    desc: 'Лёгкий хрустящий салат с тонким луком и свежей зеленью.',
    steps: ['Нарежьте огурцы тонкими слайсами.', 'Лук нарежьте перьями, зелень порубите.', 'Смешайте, посолите и заправьте маслом.'] },
  { id: 'r3', title: 'Курица с картофелем в духовке', emoji: '🍗', time: '50 мин', level: 'Средне',
    products: ['chicken', 'potato', 'garlic'],
    desc: 'Сытное блюдо из духовки с чесночным ароматом и румяной корочкой.',
    steps: ['Разогрейте духовку до 200 градусов.', 'Картофель нарежьте дольками, курицу — кусками.', 'Смешайте с маслом, чесноком, солью и перцем.', 'Запекайте 40–45 минут до корочки.'] },
  { id: 'r4', title: 'Сырные гренки', emoji: '🧀', time: '10 мин', level: 'Легко',
    products: ['bread', 'cheese', 'eggs'],
    desc: 'Хрустящие гренки в яичной пропитке под расплавленным сыром.',
    steps: ['Взбейте яйцо с щепоткой соли.', 'Обмакните ломтики хлеба в яйцо.', 'Обжарьте до румяности с двух сторон.', 'Посыпьте сыром и дайте расплавиться.'] },
  { id: 'r5', title: 'Куриный суп с морковью', emoji: '🍲', time: '40 мин', level: 'Средне',
    products: ['chicken', 'carrot', 'potato', 'onion'],
    desc: 'Домашний прозрачный бульон с овощами и нежной курицей.',
    steps: ['Сварите бульон из курицы, 25 минут.', 'Добавьте картофель кубиками.', 'Обжарьте лук с морковью, добавьте в суп.', 'Варите ещё 10 минут, посолите.'] },
  { id: 'r6', title: 'Яичница с зеленью', emoji: '🥚', time: '8 мин', level: 'Легко',
    products: ['eggs', 'greens'],
    desc: 'Самый быстрый завтрак: яйца, зелень и горячая сковорода.',
    steps: ['Разогрейте сковороду с маслом.', 'Разбейте яйца, не повредив желток.', 'Посыпьте зеленью и готовьте 4 минуты.'] },
  { id: 'r7', title: 'Молочный коктейль с хлебом', emoji: '🥛', time: '5 мин', level: 'Легко',
    products: ['milk', 'bread'],
    desc: 'Нежный домашний коктейль по-крестьянски.',
    steps: ['Размочите мякиш хлеба в молоке.', 'Взбейте блендером до однородности.', 'Охладите 10 минут и подавайте.'] },
];

const matchRecipes = (ids) =>
  RECIPES.map((r) => {
    const have = r.products.filter((p) => ids.includes(p));
    const missing = r.products.filter((p) => !ids.includes(p));
    return { ...r, have, missing, score: have.length / r.products.length };
  })
    .filter((r) => r.have.length > 0)
    .sort((a, b) => b.score - a.score || a.missing.length - b.missing.length);

/* ─────────────────────────  СОСТОЯНИЕ  ───────────────────────── */

const AppContext = createContext(null);

const INITIAL = {
  user: null,
  selected: ['eggs', 'tomatoes', 'cheese'],
  custom: [],
  notes: [
    { id: 'n1', title: 'Купить на неделю', text: 'Яйца, творог, зелень' },
    { id: 'n2', title: 'Идея для ужина', text: 'Омлет с сыром и томатами' },
  ],
  remind: true,
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.user };
    case 'LOGOUT':
      return { ...state, user: null };
    case 'TOGGLE':
      return {
        ...state,
        selected: state.selected.includes(action.id)
          ? state.selected.filter((i) => i !== action.id)
          : [...state.selected, action.id],
      };
    case 'ADD_CUSTOM': {
      const name = String(action.name).trim();
      if (!name || state.custom.some((c) => c.name.toLowerCase() === name.toLowerCase())) return state;
      const item = { id: 'c' + Date.now(), name, emoji: '🧺' };
      return { ...state, custom: [...state.custom, item], selected: [...state.selected, item.id] };
    }
    case 'CONSUME':
      return { ...state, selected: state.selected.filter((i) => !action.ids.includes(i)) };
    case 'ADD_NOTE':
      return { ...state, notes: [{ id: 'n' + Date.now(), title: action.title, text: action.text }, ...state.notes] };
    case 'UPDATE_NOTE':
      return { ...state, notes: state.notes.map((n) => (n.id === action.note.id ? action.note : n)) };
    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter((n) => n.id !== action.id) };
    case 'REMIND':
      return { ...state, remind: action.value };
    default:
      return state;
  }
}

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, INITIAL);
  const value = useMemo(() => ({
    ...state,
    login: (user) => dispatch({ type: 'LOGIN', user }),
    logout: () => dispatch({ type: 'LOGOUT' }),
    toggle: (id) => dispatch({ type: 'TOGGLE', id }),
    addCustom: (name) => dispatch({ type: 'ADD_CUSTOM', name }),
    consume: (ids) => dispatch({ type: 'CONSUME', ids }),
    addNote: (title, text) => dispatch({ type: 'ADD_NOTE', title, text }),
    updateNote: (note) => dispatch({ type: 'UPDATE_NOTE', note }),
    deleteNote: (id) => dispatch({ type: 'DELETE_NOTE', id }),
    setRemind: (v) => dispatch({ type: 'REMIND', value: v }),
  }), [state]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

const useApp = () => useContext(AppContext);

/* ─────────────────────────  UI-КИТ  ───────────────────────── */

const BTN = {
  primary: { bg: C.orange, fg: C.text },
  soft: { bg: C.cardMuted, fg: C.text },
  green: { bg: C.greenAction, fg: C.white },
  danger: { bg: C.dangerSoft, fg: C.danger },
};

function Button({ title, onPress, variant = 'primary', icon = 'arrow-forward', loading, disabled, style }) {
  const v = BTN[variant] || BTN.primary;
  const off = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={off}
      style={({ pressed }) => [s.btn, { backgroundColor: v.bg }, pressed && !off && { opacity: 0.86, transform: [{ scale: 0.99 }] }, off && { opacity: 0.45 }, style]}
    >
      {loading ? <ActivityIndicator size="small" color={v.fg} /> : (
        <>
          <Text style={[s.btnText, { color: v.fg }]} numberOfLines={1}>{title}</Text>
          {icon ? <Ionicons name={icon} size={18} color={v.fg} /> : null}
        </>
      )}
    </Pressable>
  );
}

const PILL = {
  white: { bg: C.surface, fg: C.text, bd: C.border },
  green: { bg: C.green, fg: C.greenDeep, bd: C.green },
  soft: { bg: C.greenSoft, fg: C.greenDeep, bd: C.greenSoft },
  blue: { bg: C.blue, fg: C.white, bd: C.blue },
};

function Pill({ text, variant = 'white', icon, onPress, style }) {
  const v = PILL[variant] || PILL.white;
  const inner = (
    <>
      {icon ? <Ionicons name={icon} size={12} color={v.fg} /> : null}
      <Text style={[T.label, { color: v.fg }]} numberOfLines={1}>{text}</Text>
    </>
  );
  const base = [s.pill, { backgroundColor: v.bg, borderColor: v.bd }, style];
  if (onPress) {
    return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [base, pressed && { opacity: 0.8 }]}>{inner}</Pressable>;
  }
  return <View style={base}>{inner}</View>;
}

function Field({ label, value, onChangeText, placeholder, icon, secure, error, multiline, keyboardType, autoCapitalize = 'none', style }) {
  const [focus, setFocus] = useState(false);
  const [hide, setHide] = useState(true);
  return (
    <View style={[{ marginBottom: 16 }, style]}>
      {label ? <Text style={[T.caption, { color: C.text, marginBottom: 8 }]}>{label}</Text> : null}
      <View style={[s.field, focus && { borderColor: C.greenAction }, !!error && { borderColor: C.danger }, multiline && { alignItems: 'flex-start' }]}>
        <TextInput
          style={[s.input, multiline && { height: 96, textAlignVertical: 'top' }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={C.muted}
          secureTextEntry={secure && hide}
          multiline={multiline}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
        />
        {secure ? (
          <Pressable onPress={() => setHide((h) => !h)} hitSlop={10}>
            <Ionicons name={hide ? 'eye-outline' : 'eye-off-outline'} size={18} color={C.muted} />
          </Pressable>
        ) : icon ? <Ionicons name={icon} size={18} color={C.muted} /> : null}
      </View>
      {error ? <Text style={[T.caption, { color: C.danger, marginTop: 6 }]}>{error}</Text> : null}
    </View>
  );
}

function FridgeArt({ size = 120 }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.18, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.42, height: size * 0.62, borderRadius: 6, backgroundColor: C.blue, overflow: 'hidden' }}>
        <View style={{ height: '36%', borderBottomWidth: 2.5, borderBottomColor: C.white }} />
        <View style={{ position: 'absolute', left: 5, top: '9%', width: 2.5, height: '17%', borderRadius: 2, backgroundColor: C.white }} />
        <View style={{ position: 'absolute', left: 5, top: '46%', width: 2.5, height: '22%', borderRadius: 2, backgroundColor: C.white }} />
        <View style={{ position: 'absolute', right: -3, top: '18%', width: 6, height: 6, borderRadius: 3, backgroundColor: C.orange }} />
        <View style={{ position: 'absolute', left: -3, bottom: '16%', width: 5, height: 5, borderRadius: 3, backgroundColor: C.greenAction }} />
      </View>
    </View>
  );
}

function Header({ backLabel = 'НАЗАД', onBack, step, right }) {
  return (
    <View style={s.header}>
      {onBack ? <Pill text={backLabel} icon="arrow-back" onPress={onBack} /> : <View />}
      {step ? <Text style={[T.label, { color: C.muted }]}>{step}</Text> : null}
      {right || <View />}
    </View>
  );
}

function Screen({ children, background = C.bg, scroll = true, footer }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: background }} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll ? (
          <ScrollView style={{ flex: 1 }} contentContainerStyle={s.screenBody} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        ) : <View style={[{ flex: 1 }, s.screenBody]}>{children}</View>}
        {footer ? <View style={s.screenFooter}>{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function ProductCard({ product, selected, onPress, index }) {
  const enter = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const a = Animated.timing(enter, { toValue: 1, duration: 320, delay: Math.min(index, 8) * 45, useNativeDriver: true });
    a.start();
    return () => a.stop();
  }, [enter, index]);
  return (
    <Animated.View style={{ opacity: enter, transform: [{ translateY: enter.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }] }}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        onPress={onPress}
        style={({ pressed }) => [s.product, selected && { backgroundColor: C.green }, pressed && { opacity: 0.85, transform: [{ scale: 0.97 }] }]}
      >
        <View style={s.productTop}>
          <Text style={{ fontSize: 22 }}>{product.emoji}</Text>
          <View style={[s.mark, selected && { backgroundColor: C.greenDeep, borderColor: C.greenDeep }]}>
            <Ionicons name={selected ? 'checkmark' : 'add'} size={13} color={selected ? C.white : C.muted} />
          </View>
        </View>
        <Text style={[T.caption, { color: C.text }]} numberOfLines={1}>{product.name}</Text>
      </Pressable>
    </Animated.View>
  );
}

function Row({ icon, title, subtitle, right = 'chevron', value, onSwitch, onPress }) {
  const body = (
    <>
      <View style={s.rowIcon}><Ionicons name={icon} size={17} color={C.text} /></View>
      <View style={{ flex: 1 }}>
        <Text style={[T.medium, { color: C.text }]} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text style={[T.caption, { color: C.muted, marginTop: 2 }]} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {right === 'chevron' ? <Ionicons name="chevron-forward" size={18} color={C.muted} /> : null}
      {right === 'switch' ? (
        <Switch value={value} onValueChange={onSwitch} trackColor={{ false: C.border, true: C.greenAction }} thumbColor={C.white} ios_backgroundColor={C.border} />
      ) : null}
    </>
  );
  if (onPress) return <Pressable onPress={onPress} style={({ pressed }) => [s.row, pressed && { opacity: 0.85 }]}>{body}</Pressable>;
  return <View style={s.row}>{body}</View>;
}

function RecipeCard({ recipe, onPress }) {
  const full = recipe.missing.length === 0;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.card, SHADOW, pressed && { opacity: 0.9 }]}>
      <View style={s.cardTile}><Text style={{ fontSize: 23 }}>{recipe.emoji}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={[T.h3, { color: C.text }]} numberOfLines={2}>{recipe.title}</Text>
        <Text style={[T.caption, { color: C.muted, marginTop: 3 }]}>{recipe.time} · {recipe.level}</Text>
      </View>
      <Pill text={full ? 'ВСЁ ДОМА' : 'НЕ ХВАТАЕТ ' + recipe.missing.length} variant={full ? 'green' : 'blue'} />
    </Pressable>
  );
}

function Skeleton() {
  const pulse = useRef(new Animated.Value(0.45)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 650, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0.45, duration: 650, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [pulse]);
  return (
    <Animated.View style={[s.card, { opacity: pulse }]}>
      <View style={[s.cardTile, { backgroundColor: C.cardMuted }]} />
      <View style={{ flex: 1, gap: 8 }}>
        <View style={{ height: 12, width: '78%', borderRadius: 6, backgroundColor: C.cardMuted }} />
        <View style={{ height: 12, width: '46%', borderRadius: 6, backgroundColor: C.cardMuted }} />
      </View>
    </Animated.View>
  );
}

function Empty({ icon = 'leaf-outline', title, text, actionTitle, onAction }) {
  return (
    <View style={s.empty}>
      <View style={s.emptyCircle}><Ionicons name={icon} size={26} color={C.greenDeep} /></View>
      <Text style={[T.h3, { color: C.text, textAlign: 'center', marginBottom: 6 }]}>{title}</Text>
      {text ? <Text style={[T.body, { color: C.muted, textAlign: 'center', lineHeight: 20 }]}>{text}</Text> : null}
      {actionTitle ? <Button title={actionTitle} onPress={onAction} style={{ marginTop: 16, alignSelf: 'stretch' }} /> : null}
    </View>
  );
}

/* ─────────────────────────  ЭКРАНЫ  ───────────────────────── */

function StartScreen({ navigation }) {
  const float = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(float, { toValue: 1, duration: 2400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      Animated.timing(float, { toValue: 0, duration: 2400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [float]);

  return (
    <Screen background={C.mint} scroll={false} footer={
      <>
        <Button title="Запустить" onPress={() => navigation.navigate('Login')} />
        <Text style={[T.caption, { color: C.muted, textAlign: 'center', marginTop: 12 }]}>Выбор продуктов займёт меньше минуты</Text>
      </>
    }>
      <Header step="01 / 04" right={<Pill text="КУХНЯ ДОМА" />} />
      <View style={s.hero}>
        <Pill text="ИДЕЯ НА УЖИН" />
        <View style={s.heroStage}>
          <View style={[s.ring, { width: 178, height: 178, borderRadius: 89, borderColor: 'rgba(51,81,42,0.14)' }]} />
          <View style={[s.ring, { width: 148, height: 148, borderRadius: 74, borderColor: 'rgba(51,81,42,0.10)' }]} />
          <Animated.View style={{ transform: [{ translateY: float.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) }] }}>
            <FridgeArt size={132} />
          </Animated.View>
          <View style={[s.dot, { width: 28, height: 28, borderRadius: 14, backgroundColor: C.blue, right: 14, top: 44 }]}>
            <Ionicons name="sparkles" size={12} color={C.white} />
          </View>
          <View style={[s.dot, { width: 24, height: 24, borderRadius: 12, backgroundColor: C.orange, left: 16, bottom: 44 }]}>
            <Ionicons name="add" size={13} color={C.white} />
          </View>
        </View>
        <Text style={[T.label, { color: C.greenDeep }]}>РЕЦЕПТЫ ИЗ ТОГО, ЧТО ЕСТЬ</Text>
      </View>
      <Text style={[T.h1, { fontSize: 32, color: C.text }]}>Что в</Text>
      <Text style={[T.h1, { fontSize: 32, color: C.text, marginBottom: 12 }]}>холодильнике?</Text>
      <Text style={[T.body, { color: C.text, opacity: 0.75, lineHeight: 21 }]}>Отметь продукты, которые есть дома, и найди рецепт на сегодня.</Text>
    </Screen>
  );
}

function LoginScreen({ navigation }) {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);

  const submit = () => {
    const e = {};
    if (!isEmail(email)) e.email = 'Введите корректную почту';
    if (!pass) e.pass = 'Введите пароль';
    setErr(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      login({ name: email.trim().split('@')[0], email: email.trim() });
      navigation.reset({ index: 0, routes: [{ name: 'Products' }] });
    }, 450);
  };

  return (
    <Screen footer={<Button title="Войти" loading={busy} onPress={submit} />}>
      <Header step="02 / 04" onBack={() => navigation.goBack()} />
      <View style={s.banner}>
        <View style={{ flex: 1 }}>
          <Text style={[T.label, { color: C.greenDeep, marginBottom: 5 }]}>КУХНЯ ДОМА</Text>
          <Text style={[T.medium, { color: C.text, lineHeight: 19 }]}>Твои рецепты и заметки всегда под рукой</Text>
        </View>
        <FridgeArt size={56} />
      </View>
      <Text style={[T.h1, { color: C.text, marginBottom: 8 }]}>С возвращением!</Text>
      <Text style={[T.body, { color: C.muted, lineHeight: 20 }]}>Войди, чтобы продолжить с того места, где остановился.</Text>
      <View style={{ marginTop: 24 }}>
        <Field label="Электронная почта" value={email} onChangeText={setEmail} placeholder="name@example.com" icon="mail-outline" keyboardType="email-address" error={err.email} />
        <Field label="Пароль" value={pass} onChangeText={setPass} placeholder="Введи пароль" secure error={err.pass} />
        <Pressable hitSlop={8} style={{ alignSelf: 'flex-start' }} onPress={() => Alert.alert('Письмо отправлено', isEmail(email) ? 'Ссылка для сброса пароля ушла на ' + email.trim() + '.' : 'Сначала укажи почту в поле выше.')}>
          <Text style={s.link}>Забыли пароль?</Text>
        </Pressable>
      </View>
      <Text style={[T.caption, { color: C.muted, textAlign: 'center', marginTop: 20 }]}>
        Нет аккаунта? <Text style={s.link} onPress={() => navigation.navigate('Register')}>Зарегистрироваться</Text>
      </Text>
    </Screen>
  );
}

function RegisterScreen({ navigation }) {
  const { login } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);

  const submit = () => {
    const e = {};
    if (!name.trim()) e.name = 'Напиши, как к тебе обращаться';
    if (!isEmail(email)) e.email = 'Введите корректную почту';
    if (pass.length < 8) e.pass = 'Минимум 8 символов';
    setErr(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      login({ name: name.trim(), email: email.trim() });
      navigation.reset({ index: 0, routes: [{ name: 'Products' }] });
    }, 450);
  };

  return (
    <Screen footer={<Button title="Создать аккаунт" loading={busy} onPress={submit} />}>
      <Header step="03 / 04" onBack={() => navigation.goBack()} />
      <View style={s.banner}>
        <View style={{ flex: 1 }}>
          <Text style={[T.label, { color: C.greenDeep, marginBottom: 5 }]}>КУХНЯ ДОМА</Text>
          <Text style={[T.medium, { color: C.text, lineHeight: 19 }]}>Идеи для ужина и списки покупок в одном месте</Text>
        </View>
        <FridgeArt size={56} />
      </View>
      <Text style={[T.h1, { color: C.text, marginBottom: 8 }]}>Регистрация</Text>
      <Text style={[T.body, { color: C.muted, lineHeight: 20 }]}>Создай аккаунт, чтобы сохранять заметки и рецепты.</Text>
      <View style={{ marginTop: 24 }}>
        <Field label="Имя" value={name} onChangeText={setName} placeholder="Как к тебе обращаться" icon="person-outline" autoCapitalize="words" error={err.name} />
        <Field label="Электронная почта" value={email} onChangeText={setEmail} placeholder="name@example.com" icon="mail-outline" keyboardType="email-address" error={err.email} />
        <Field label="Пароль" value={pass} onChangeText={setPass} placeholder="Минимум 8 символов" secure error={err.pass} />
      </View>
      <Text style={[T.caption, { color: C.muted, textAlign: 'center', marginTop: 12 }]}>
        Уже есть аккаунт? <Text style={s.link} onPress={() => navigation.goBack()}>Войти</Text>
      </Text>
    </Screen>
  );
}

function ProductsScreen({ navigation }) {
  const { user, selected, custom, toggle, addCustom, logout } = useApp();
  const [name, setName] = useState('');

  const all = useMemo(() => PRODUCTS.concat(custom), [custom]);
  const columns = useMemo(() => {
    const out = [];
    for (let i = 0; i < all.length; i += 2) out.push(all.slice(i, i + 2));
    return out;
  }, [all]);
  const names = all.filter((p) => selected.includes(p.id)).map((p) => p.name.toLowerCase());

  const back = () => {
    if (navigation.canGoBack()) return navigation.goBack();
    Alert.alert('Выйти из аккаунта?', 'Ты вернёшься на стартовый экран. Продукты и заметки сохранятся.', [
      { text: 'Остаться', style: 'cancel' },
      { text: 'Выйти', style: 'destructive', onPress: () => { logout(); navigation.reset({ index: 0, routes: [{ name: 'Start' }] }); } },
    ]);
  };

  return (
    <Screen footer={
      <>
        <Text style={[T.caption, { color: C.muted }]} numberOfLines={2}>
          {names.length ? 'Выбрано: ' + names.join(', ') : 'Пока ничего не выбрано'}
        </Text>
        <Button title="Найти рецепты" disabled={!selected.length} onPress={() => navigation.navigate('Recipes')} style={{ marginTop: 10 }} />
      </>
    }>
      <Header step="04 / 04" onBack={back} right={<Pill text="АККАУНТ" icon="person-circle-outline" onPress={() => navigation.navigate('Profile')} />} />
      <Pill text="ПОДБОР РЕЦЕПТОВ" variant="soft" />
      <Text style={[T.h1, { color: C.text, marginTop: 12, marginBottom: 8 }]}>Выбери продукты</Text>
      <Text style={[T.body, { color: C.muted, lineHeight: 20, marginBottom: 24 }]}>Отметь, что есть дома. По этим продуктам подберём рецепты.</Text>

      <View style={s.between}>
        <Text style={[T.h3, { color: C.text }]}>Продукты</Text>
        <Pill text={selected.length + ' ВЫБРАНО'} variant="blue" />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 }}>
        <Text style={[T.caption, { color: C.muted }]}>Листай вбок, чтобы увидеть все {all.length} продуктов</Text>
        <Ionicons name="swap-horizontal" size={15} color={C.muted} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.grid} contentContainerStyle={{ paddingRight: 24 }}>
        {columns.map((col, ci) => (
          <View key={'col' + ci}>
            {col.map((p, ri) => (
              <ProductCard key={p.id} product={p} index={ci * 2 + ri} selected={selected.includes(p.id)} onPress={() => toggle(p.id)} />
            ))}
          </View>
        ))}
      </ScrollView>

      <Text style={[T.caption, { color: C.text, marginBottom: 8 }]}>Добавь свой продукт</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Field value={name} onChangeText={setName} placeholder="Например, брокколи" autoCapitalize="sentences" style={{ flex: 1, marginBottom: 0 }} />
        <Button title="Добавить" variant="soft" icon={null} disabled={!name.trim()} onPress={() => { addCustom(name); setName(''); }} />
      </View>
      {user ? <Text style={[T.caption, { color: C.muted, marginTop: 16 }]}>Аккаунт: {user.name}</Text> : null}
    </Screen>
  );
}

function RecipesScreen({ navigation }) {
  const { selected } = useApp();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    const t = setTimeout(() => {
      if (!alive) return;
      setList(matchRecipes(selected));
      setLoading(false);
    }, 450);
    return () => { alive = false; clearTimeout(t); };
  }, [selected]);

  return (
    <Screen>
      <Header onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />
      <Pill text="ПОДБОР РЕЦЕПТОВ" variant="soft" />
      <Text style={[T.h1, { color: C.text, marginTop: 12, marginBottom: 8 }]}>Рецепты для тебя</Text>
      <Text style={[T.body, { color: C.muted, lineHeight: 20 }]}>
        {loading ? 'Смотрим, что можно приготовить из твоих продуктов…'
          : list.length ? 'Нашли ' + list.length + ' ' + plural(list.length, ['рецепт', 'рецепта', 'рецептов']) + ' по твоим продуктам.'
            : 'По выбранным продуктам пока ничего не нашлось.'}
      </Text>
      <View style={{ marginTop: 20 }}>
        {loading ? (<><Skeleton /><Skeleton /><Skeleton /></>)
          : list.length ? list.map((r) => (
            <RecipeCard key={r.id} recipe={r} onPress={() => navigation.navigate('RecipeDetail', { recipeId: r.id })} />
          )) : (
            <Empty icon="search-outline" title="Ничего не нашлось" text="Добавь ещё пару продуктов — например, яйца или хлеб." actionTitle="Добавить продукты" onAction={() => navigation.goBack()} />
          )}
      </View>
    </Screen>
  );
}

function RecipeDetailScreen({ route, navigation }) {
  const { selected, custom, consume } = useApp();
  const id = route.params ? route.params.recipeId : null;
  const recipe = RECIPES.find((r) => r.id === id);
  const all = PRODUCTS.concat(custom);
  const nameOf = (pid) => { const f = all.find((p) => p.id === pid); return f ? f.name : pid; };

  if (!recipe) {
    return (
      <Screen>
        <Header onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />
        <Empty icon="alert-circle-outline" title="Рецепт не найден" text="Вернись к списку и выбери другой рецепт." actionTitle="К списку" onAction={() => navigation.goBack()} />
      </Screen>
    );
  }

  const missing = recipe.products.filter((p) => !selected.includes(p));

  const cook = () => {
    const used = recipe.products.filter((p) => selected.includes(p));
    if (!used.length) {
      Alert.alert('Нечего списывать', 'В холодильнике нет ингредиентов этого блюда — отметь их на экране продуктов.');
      return;
    }
    Alert.alert('Приготовить блюдо?', 'Спишем использованные продукты: ' + used.map(nameOf).join(', ').toLowerCase() + '.', [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Приготовить', onPress: () => {
        consume(used);
        Alert.alert('Готово!', 'Продукты списаны из холодильника. Приятного аппетита!', [{ text: 'Отлично', onPress: () => navigation.goBack() }]);
      } },
    ]);
  };

  return (
    <Screen footer={<Button title="Приготовить" icon="restaurant-outline" onPress={cook} />}>
      <Header onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />
      <View style={s.detailHero}><Text style={{ fontSize: 68 }}>{recipe.emoji}</Text></View>
      <Text style={[T.h1, { color: C.text, marginBottom: 8 }]}>{recipe.title}</Text>
      <Text style={[T.body, { color: C.muted, lineHeight: 20 }]}>{recipe.desc}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
        <Pill text={recipe.time} icon="time-outline" />
        <Pill text={recipe.level} icon="speedometer-outline" />
        <Pill text={missing.length ? 'НЕ ХВАТАЕТ ' + missing.length : 'ВСЁ ДОМА'} variant={missing.length ? 'blue' : 'green'} />
      </View>
      <Text style={s.section}>ИНГРЕДИЕНТЫ</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {recipe.products.map((p) => (
          <Pill key={p} text={nameOf(p)} variant={missing.includes(p) ? 'white' : 'soft'} icon={missing.includes(p) ? 'add-outline' : 'checkmark'} style={{ marginBottom: 8 }} />
        ))}
      </View>
      <Text style={s.section}>ПРИГОТОВЛЕНИЕ</Text>
      {recipe.steps.map((step, i) => (
        <View key={'s' + i} style={s.step}>
          <View style={s.stepNum}><Text style={[T.caption, { color: C.greenDeep, fontWeight: '700' }]}>{i + 1}</Text></View>
          <Text style={[T.body, { flex: 1, color: C.text, lineHeight: 21 }]}>{step}</Text>
        </View>
      ))}
    </Screen>
  );
}

function ProfileScreen({ navigation }) {
  const { user, notes } = useApp();
  return (
    <Screen footer={<Button title="Новая заметка" icon="add" onPress={() => navigation.navigate('NoteModal')} />}>
      <Header backLabel="ПРОДУКТЫ" onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />
      <Text style={[T.h1, { color: C.text, marginBottom: 8 }]}>Профиль</Text>
      <Text style={[T.body, { color: C.muted, lineHeight: 20, marginBottom: 20 }]}>Твои настройки и кухонные заметки.</Text>

      <View style={s.account}>
        <View style={{ flex: 1 }}>
          <Text style={[T.label, { color: C.greenDeep, marginBottom: 4 }]}>АККАУНТ</Text>
          <Text style={[T.h2, { color: C.text }]}>{user ? user.name : 'Гость'}</Text>
          <Text style={[T.caption, { color: C.greenDeep, opacity: 0.8, marginTop: 2 }]}>{user ? user.email : 'name@example.com'}</Text>
        </View>
        <View style={s.avatar}><Ionicons name="person" size={26} color={C.greenDeep} /></View>
      </View>

      <Text style={s.section}>ЛИЧНОЕ</Text>
      <Row icon="options-outline" title="Настройки" subtitle="Аккаунт и уведомления" onPress={() => navigation.navigate('Settings')} />

      <View style={[s.between, { marginTop: 14, marginBottom: 12 }]}>
        <Text style={[T.h3, { color: C.text }]}>Мои заметки</Text>
        <Pill text={notes.length + ' ' + plural(notes.length, ['ЗАМЕТКА', 'ЗАМЕТКИ', 'ЗАМЕТОК'])} variant="blue" />
      </View>

      {notes.length ? notes.map((n) => (
        <Row key={n.id} icon="document-text-outline" title={n.title} subtitle={n.text || 'Без текста'} onPress={() => navigation.navigate('NoteModal', { noteId: n.id })} />
      )) : (
        <Empty icon="document-text-outline" title="Заметок пока нет" text="Запиши идею для ужина или список покупок." actionTitle="Создать заметку" onAction={() => navigation.navigate('NoteModal')} />
      )}
    </Screen>
  );
}

function SettingsScreen({ navigation }) {
  const { user, remind, setRemind, logout } = useApp();
  const email = user ? user.email : 'name@example.com';
  return (
    <Screen footer={
      <Button title="Выйти из аккаунта" variant="danger" icon="log-out-outline" onPress={() => {
        Alert.alert('Выйти из аккаунта?', 'Продукты и заметки сохранятся на устройстве.', [
          { text: 'Отмена', style: 'cancel' },
          { text: 'Выйти', style: 'destructive', onPress: () => { logout(); navigation.reset({ index: 0, routes: [{ name: 'Start' }] }); } },
        ]);
      }} />
    }>
      <Header backLabel="ПРОФИЛЬ" onBack={() => navigation.goBack()} right={<Pill text="КУХНЯ ДОМА" variant="green" />} />
      <Pill text="ЛИЧНОЕ" variant="soft" />
      <Text style={[T.h1, { color: C.text, marginTop: 12, marginBottom: 8 }]}>Настройки</Text>
      <Text style={[T.body, { color: C.muted, lineHeight: 20, marginBottom: 24 }]}>Управляй аккаунтом и выбирай, какие напоминания получать.</Text>
      <Text style={s.section}>АККАУНТ</Text>
      <Row icon="mail-outline" title="Электронная почта" subtitle={email} onPress={() => Alert.alert('Электронная почта', 'Текущий адрес: ' + email)} />
      <Row icon="lock-closed-outline" title="Изменить пароль" onPress={() => Alert.alert('Смена пароля', 'Ссылка для смены пароля отправлена на ' + email + '.')} />
      <Text style={s.section}>УВЕДОМЛЕНИЯ</Text>
      <Row icon="notifications-outline" title="Напоминать об ужине" subtitle="Подсказка, если ещё не выбрала рецепт" right="switch" value={remind} onSwitch={setRemind} />
    </Screen>
  );
}

function NoteModalScreen({ route, navigation }) {
  const { notes, addNote, updateNote, deleteNote } = useApp();
  const noteId = route.params ? route.params.noteId : null;
  const editing = notes.find((n) => n.id === noteId);
  const [title, setTitle] = useState(editing ? editing.title : '');
  const [text, setText] = useState(editing ? editing.text : '');

  const save = () => {
    if (editing) updateNote({ ...editing, title: title.trim(), text: text.trim() });
    else addNote(title.trim(), text.trim());
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable style={[StyleSheet.absoluteFillObject, { backgroundColor: C.scrim }]} onPress={() => navigation.goBack()} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <SafeAreaView edges={['bottom']} style={s.sheet}>
          <View style={s.handle} />
          <Text style={[T.h2, { color: C.text, marginBottom: 6 }]}>{editing ? 'Заметка' : 'Новая заметка'}</Text>
          <Text style={[T.body, { color: C.muted, lineHeight: 20 }]}>Запиши идею для ужина или список покупок.</Text>
          <View style={{ marginTop: 16 }}>
            <Field label="Заголовок" value={title} onChangeText={setTitle} placeholder="Например, Купить на неделю" autoCapitalize="sentences" />
            <Field label="Текст заметки" value={text} onChangeText={setText} placeholder="Напиши, что хочешь запомнить" multiline autoCapitalize="sentences" />
          </View>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 4 }}>
            <Button title="Отмена" variant="soft" icon={null} onPress={() => navigation.goBack()} style={{ flex: 1 }} />
            <Button title="Сохранить" variant="green" icon={null} disabled={!title.trim()} onPress={save} style={{ flex: 1 }} />
          </View>
          {editing ? (
            <Pressable hitSlop={8} style={{ alignSelf: 'center', marginTop: 14 }} onPress={() => { deleteNote(editing.id); navigation.goBack(); }}>
              <Text style={[T.caption, { color: C.danger, textDecorationLine: 'underline' }]}>Удалить заметку</Text>
            </Pressable>
          ) : null}
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}

/* ─────────────────────────  НАВИГАЦИЯ  ───────────────────────── */

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const { user } = useApp();
  return (
    <Stack.Navigator
      initialRouteName={user ? 'Products' : 'Start'}
      screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: C.bg } }}
    >
      <Stack.Screen name="Start" component={StartScreen} options={{ contentStyle: { backgroundColor: C.mint } }} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Products" component={ProductsScreen} />
      <Stack.Screen name="Recipes" component={RecipesScreen} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="NoteModal" component={NoteModalScreen} options={{ presentation: 'transparentModal', animation: 'slide_from_bottom', contentStyle: { backgroundColor: 'transparent' } }} />
    </Stack.Navigator>
  );
}

const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, primary: C.greenAction, background: C.bg, card: C.surface, text: C.text, border: C.border, notification: C.orange },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer theme={theme}>
          <StatusBar style="dark" />
          <RootNavigator />
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}

/* ─────────────────────────  СТИЛИ  ───────────────────────── */

const s = StyleSheet.create({
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 52, paddingHorizontal: 20, paddingVertical: 14, borderRadius: R.md },
  btnText: { fontSize: 15, fontWeight: '700', flexShrink: 1 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: R.pill, borderWidth: 1, alignSelf: 'flex-start' },
  field: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: R.md, paddingHorizontal: 14 },
  input: { flex: 1, paddingVertical: 14, fontSize: 14, color: C.text },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 24 },
  screenBody: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24 },
  screenFooter: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 16 },
  hero: { backgroundColor: C.green, borderRadius: R.xl, padding: 16, marginBottom: 24 },
  heroStage: { height: 188, alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', borderWidth: 1 },
  dot: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.green, borderRadius: R.lg, padding: 16, marginBottom: 24 },
  link: { fontSize: 14, fontWeight: '500', color: C.greenAction, textDecorationLine: 'underline' },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  grid: { marginTop: 14, marginBottom: 16, marginHorizontal: -24, paddingLeft: 24 },
  product: { width: 104, height: 92, backgroundColor: C.cardMuted, borderRadius: R.md, padding: 12, marginRight: 8, marginBottom: 8, justifyContent: 'space-between' },
  productTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  mark: { width: 22, height: 22, borderRadius: 11, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: R.md, padding: 14, marginBottom: 10 },
  rowIcon: { width: 34, height: 34, borderRadius: R.sm, backgroundColor: C.greenSoft, alignItems: 'center', justifyContent: 'center' },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: R.lg, padding: 14, marginBottom: 10 },
  cardTile: { width: 46, height: 46, borderRadius: R.md, backgroundColor: C.greenSoft, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: R.lg, padding: 24, marginBottom: 10 },
  emptyCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: C.greenSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  detailHero: { backgroundColor: C.green, borderRadius: R.xl, alignItems: 'center', justifyContent: 'center', paddingVertical: 36, marginBottom: 20 },
  section: { fontSize: 10, fontWeight: '700', letterSpacing: 0.9, textTransform: 'uppercase', color: C.muted, marginTop: 24, marginBottom: 12 },
  step: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  stepNum: { width: 26, height: 26, borderRadius: 13, backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' },
  account: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.green, borderRadius: R.lg, padding: 16, marginBottom: 24 },
  avatar: { width: 54, height: 54, borderRadius: 27, backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center' },
  sheet: { backgroundColor: C.bg, borderTopLeftRadius: R.xl, borderTopRightRadius: R.xl, paddingHorizontal: 24, paddingTop: 12, paddingBottom: 20, shadowColor: '#26321F', shadowOpacity: 0.18, shadowOffset: { width: 0, height: -6 }, shadowRadius: 24, elevation: 16 },
  handle: { width: 44, height: 4, borderRadius: 2, backgroundColor: C.border, alignSelf: 'center', marginBottom: 16 },
});
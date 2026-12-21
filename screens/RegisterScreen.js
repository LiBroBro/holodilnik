import React, { useState } from 'react';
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

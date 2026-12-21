import React, { useState } from 'react';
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

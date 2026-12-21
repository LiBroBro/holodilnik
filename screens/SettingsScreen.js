import React from 'react';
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

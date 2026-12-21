import React from 'react';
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

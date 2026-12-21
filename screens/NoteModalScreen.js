import React, { useState } from 'react';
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

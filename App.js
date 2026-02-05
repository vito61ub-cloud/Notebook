import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { createNote, sortNotesByUpdatedDesc } from './src/model/noteModel';
import { createAsyncStorageNoteRepository } from './src/storage/asyncStorageNoteRepository';

const repository = createAsyncStorageNoteRepository();

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    repository.list().then(setNotes);
  }, []);

  const filteredNotes = useMemo(() => {
    const lower = search.toLowerCase();
    return sortNotesByUpdatedDesc(notes).filter(
      (note) =>
        note.title.toLowerCase().includes(lower) ||
        note.content.toLowerCase().includes(lower)
    );
  }, [notes, search]);

  const currentNote = useMemo(
    () => notes.find((note) => note.id === selectedId) || null,
    [notes, selectedId]
  );

  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title);
      setContent(currentNote.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [currentNote]);

  async function saveNote() {
    if (!title.trim() && !content.trim()) {
      return;
    }

    setIsSaving(true);
    if (currentNote) {
      const updated = { ...currentNote, title: title.trim(), content: content.trim() };
      const saved = await repository.update(updated);
      setNotes((prev) => sortNotesByUpdatedDesc(prev.map((note) => (note.id === saved.id ? saved : note))));
    } else {
      const note = createNote({ title: title.trim(), content: content.trim() });
      const saved = await repository.create(note);
      setNotes((prev) => sortNotesByUpdatedDesc([saved, ...prev]));
      setSelectedId(saved.id);
    }
    setIsSaving(false);
  }

  async function deleteSelected() {
    if (!currentNote) {
      return;
    }

    Alert.alert('Delete note?', 'This action cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await repository.remove(currentNote.id);
          setNotes((prev) => prev.filter((note) => note.id !== currentNote.id));
          setSelectedId(null);
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Notebook</Text>

      <TextInput
        placeholder="Search notes"
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      <View style={styles.layout}>
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          style={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No notes yet. Tap New Note to begin.</Text>}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedId(item.id)}
              style={[styles.noteCard, selectedId === item.id && styles.noteCardSelected]}
            >
              <Text style={styles.noteTitle}>{item.title || 'Untitled'}</Text>
              <Text style={styles.noteDate}>{new Date(item.updatedAt).toLocaleString()}</Text>
            </Pressable>
          )}
        />

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.editor}>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Title"
            style={styles.titleInput}
          />
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder="Write your note..."
            multiline
            style={styles.contentInput}
          />

          <View style={styles.actions}>
            <Pressable onPress={() => setSelectedId(null)} style={styles.buttonSecondary}>
              <Text>New Note</Text>
            </Pressable>
            {currentNote && (
              <Pressable onPress={deleteSelected} style={styles.buttonDanger}>
                <Text style={styles.inverse}>Delete</Text>
              </Pressable>
            )}
            <Pressable onPress={saveNote} style={styles.buttonPrimary}>
              <Text style={styles.inverse}>{isSaving ? 'Saving...' : 'Save'}</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F4F6FB' },
  heading: { fontSize: 28, fontWeight: '700', marginBottom: 12 },
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderColor: '#D9DCE4',
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
  },
  layout: { flex: 1, flexDirection: 'row', gap: 12 },
  list: { flex: 1, backgroundColor: '#fff', borderRadius: 8, padding: 8 },
  editor: { flex: 2, backgroundColor: '#fff', borderRadius: 8, padding: 12 },
  noteCard: { padding: 10, borderBottomColor: '#ECEEF5', borderBottomWidth: 1 },
  noteCardSelected: { backgroundColor: '#EBF1FF' },
  noteTitle: { fontSize: 16, fontWeight: '600' },
  noteDate: { fontSize: 12, color: '#6E7380', marginTop: 4 },
  empty: { padding: 12, color: '#6E7380' },
  titleInput: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  contentInput: {
    flex: 1,
    textAlignVertical: 'top',
    borderColor: '#D9DCE4',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    minHeight: 180,
  },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 12 },
  buttonPrimary: { backgroundColor: '#2E6BFF', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  buttonSecondary: { backgroundColor: '#E8EBF2', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  buttonDanger: { backgroundColor: '#CB334D', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  inverse: { color: 'white', fontWeight: '600' },
});

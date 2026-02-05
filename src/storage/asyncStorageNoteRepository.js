import { touchNote, sortNotesByUpdatedDesc } from '../model/noteModel.js';

const STORAGE_KEY = 'notebook.notes.v1';

async function getStorage() {
  const module = await import('@react-native-async-storage/async-storage');
  return module.default;
}

export function createNoteRepository(storage) {
  return {
    async list() {
      const raw = await storage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return sortNotesByUpdatedDesc(parsed);
    },
    async create(note) {
      const existing = await this.list();
      const next = sortNotesByUpdatedDesc([note, ...existing]);
      await storage.setItem(STORAGE_KEY, JSON.stringify(next));
      return note;
    },
    async update(note) {
      const existing = await this.list();
      const updated = touchNote(note);
      const next = sortNotesByUpdatedDesc(existing.map((item) => (item.id === updated.id ? updated : item)));
      await storage.setItem(STORAGE_KEY, JSON.stringify(next));
      return updated;
    },
    async remove(id) {
      const existing = await this.list();
      const next = existing.filter((item) => item.id !== id);
      await storage.setItem(STORAGE_KEY, JSON.stringify(next));
    },
  };
}

export function createAsyncStorageNoteRepository() {
  return {
    async list() {
      const storage = await getStorage();
      return createNoteRepository(storage).list();
    },
    async create(note) {
      const storage = await getStorage();
      return createNoteRepository(storage).create(note);
    },
    async update(note) {
      const storage = await getStorage();
      return createNoteRepository(storage).update(note);
    },
    async remove(id) {
      const storage = await getStorage();
      return createNoteRepository(storage).remove(id);
    },
  };
}

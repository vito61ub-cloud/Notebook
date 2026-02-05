import crypto from 'node:crypto';

export function createNote({ title = '', content = '' }) {
  const timestamp = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title,
    content,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function touchNote(note, updates = {}) {
  return {
    ...note,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
}

export function sortNotesByUpdatedDesc(notes) {
  return [...notes].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

function createId() {
  return `note_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function createNote({ title = '', content = '' }) {
  const timestamp = new Date().toISOString();
  return {
    id: createId(),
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

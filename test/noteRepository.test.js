import test from 'node:test';
import assert from 'node:assert/strict';
import { createNote, touchNote } from '../src/model/noteModel.js';
import { createMemoryStorage } from '../src/storage/memoryStorage.js';
import { createNoteRepository } from '../src/storage/asyncStorageNoteRepository.js';

test('create/list/update/remove note flow', async () => {
  const repository = createNoteRepository(createMemoryStorage());

  const created = createNote({ title: 'Plan', content: 'Buy milk' });
  await repository.create(created);

  let notes = await repository.list();
  assert.equal(notes.length, 1);
  assert.equal(notes[0].title, 'Plan');

  const touched = touchNote(created, { content: 'Buy milk and eggs' });
  const updated = await repository.update(touched);
  assert.equal(updated.content, 'Buy milk and eggs');

  notes = await repository.list();
  assert.equal(notes.length, 1);
  assert.equal(notes[0].content, 'Buy milk and eggs');

  await repository.remove(created.id);
  notes = await repository.list();
  assert.equal(notes.length, 0);
});

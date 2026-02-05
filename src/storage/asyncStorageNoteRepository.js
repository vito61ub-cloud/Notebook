import AsyncStorage from '@react-native-async-storage/async-storage';
import { createNoteRepository } from './noteRepository.js';

export function createAsyncStorageNoteRepository() {
  return createNoteRepository(AsyncStorage);
}

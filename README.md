# Notebook Mobile

A lightweight React Native note-taking app with local persistence.

## Features

- Create, edit, delete notes.
- Search notes by title/content.
- Sort notes by latest update.
- Save indicator and delete confirmation.

## Data model

Each note stores:

- `id`
- `title`
- `content`
- `createdAt`
- `updatedAt`

## Architecture

- `App.js`: list + editor UI and interactions.
- `src/model/noteModel.js`: note creation/update/sort logic.
- `src/storage/noteRepository.js`: storage-agnostic CRUD repository logic.
- `src/storage/asyncStorageNoteRepository.js`: AsyncStorage adapter for the app runtime.
- `src/storage/memoryStorage.js`: in-memory adapter for testing.

## How to see the app

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Expo dev server:

   ```bash
   npm run start
   ```

3. Open it in one of these ways:
   - Press `a` in the terminal for Android emulator.
   - Press `i` for iOS simulator (macOS).
   - Scan the QR code in Expo Go on your phone.
   - Press `w` to open the web preview.

## Run tests

```bash
npm test
```

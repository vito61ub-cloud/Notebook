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
- `src/storage/asyncStorageNoteRepository.js`: persistence repository abstraction.
- `src/storage/memoryStorage.js`: in-memory adapter for testing.

## Run tests

```bash
npm test
```

## Run app

This repository includes app source, but no Expo CLI scaffolding. You can integrate these files into an Expo project and add:

- `react-native`
- `react`
- `@react-native-async-storage/async-storage`

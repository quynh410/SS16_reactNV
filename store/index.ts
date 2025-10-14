import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';
import displayModeReducer from './displayModeSlice';
import favoritesReducer from './favoritesSlice';
import languageReducer from './languageSlice';
import randomNumbersReducer from './randomNumbersSlice';

// Cấu hình Redux store
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    randomNumbers: randomNumbersReducer,
    displayMode: displayModeReducer,
    favorites: favoritesReducer,
    language: languageReducer,
  },
});

// Export types cho TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

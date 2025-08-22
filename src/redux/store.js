import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './slices/themeSlice';
import languageReducer from './slices/languageSlice';
import cartReducer from './slices/cartSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    language: languageReducer,
    cart: cartReducer,
  },
});

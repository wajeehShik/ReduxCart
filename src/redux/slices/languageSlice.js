import { createSlice } from '@reduxjs/toolkit';

const initialState = localStorage.getItem('language') || 'en';

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    toggleLanguage: state => {
      const newLang = state === 'en' ? 'ar' : 'en';
      localStorage.setItem('language', newLang);
      return newLang;
    },
  },
});

export const { toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;

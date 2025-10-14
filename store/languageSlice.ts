import { createSlice } from '@reduxjs/toolkit';

// Định nghĩa kiểu dữ liệu cho ngôn ngữ
export type Language = 'en' | 'vi';

// Định nghĩa state cho ngôn ngữ
interface LanguageState {
  currentLanguage: Language;
}

// Khởi tạo state ban đầu
const initialState: LanguageState = {
  currentLanguage: 'en', // Mặc định là tiếng Anh
};

// Tạo language slice
const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    // Action để chuyển sang tiếng Anh
    setEnglish: (state) => {
      state.currentLanguage = 'en';
    },
    // Action để chuyển sang tiếng Việt
    setVietnamese: (state) => {
      state.currentLanguage = 'vi';
    },
    // Action để chuyển đổi ngôn ngữ
    toggleLanguage: (state) => {
      state.currentLanguage = state.currentLanguage === 'en' ? 'vi' : 'en';
    },
  },
});

// Export actions
export const { setEnglish, setVietnamese, toggleLanguage } = languageSlice.actions;

// Export reducer
export default languageSlice.reducer;

import { Language } from './languageSlice';

// Định nghĩa interface cho translations
export interface Translations {
  // Language Screen
  languageTitle: string;
  currentLanguage: string;
  switchLanguage: string;
  english: string;
  vietnamese: string;
  
  // Home Screen
  homeTitle: string;
  welcomeMessage: string;
  featuresDescription: string;
  counterFeature: string;
  randomFeature: string;
  displayFeature: string;
  favoritesFeature: string;
  languageFeature: string;
  
  // Counter Screen
  counterTitle: string;
  increment: string;
  decrement: string;
  
  // Random Numbers Screen
  randomTitle: string;
  generateNumbers: string;
  noNumbersYet: string;
  
  // Display Mode Screen
  displayTitle: string;
  listMode: string;
  gridMode: string;
  
  // Favorites Screen
  favoritesTitle: string;
  addUser: string;
  addUserPlaceholder: string;
  resetToInitial: string;
  like: string;
  unlike: string;
  remove: string;
  confirmDelete: string;
  confirmReset: string;
  cancel: string;
  delete: string;
  reset: string;
  errorMessage: string;
  pleaseEnterName: string;
  
  // Common
  userName: string;
  favorites: string;
}

// Translations cho tiếng Anh
const enTranslations: Translations = {
  // Language Screen
  languageTitle: 'Language Settings',
  currentLanguage: 'Current Language',
  switchLanguage: 'Switch Language',
  english: 'English',
  vietnamese: 'Vietnamese',
  
  // Home Screen
  homeTitle: 'Home',
  welcomeMessage: 'Welcome to Redux Toolkit App!',
  featuresDescription: 'Switch between tabs to explore features:',
  counterFeature: '• Counter - Basic counting',
  randomFeature: '• Random - Generate random numbers',
  displayFeature: '• Display - List/Grid view modes',
  favoritesFeature: '• Favorites - Manage favorite users',
  languageFeature: '• Language - Switch app language',
  
  // Counter Screen
  counterTitle: 'Counter App',
  increment: '+',
  decrement: '-',
  
  // Random Numbers Screen
  randomTitle: 'Random Numbers List',
  generateNumbers: 'Generate Numbers',
  noNumbersYet: 'No numbers yet',
  
  // Display Mode Screen
  displayTitle: 'Display Mode',
  listMode: 'List mode',
  gridMode: 'Grid mode',
  
  // Favorites Screen
  favoritesTitle: 'List Favorites User',
  addUser: 'Add',
  addUserPlaceholder: 'Enter new user name',
  resetToInitial: 'Reset to initial state',
  like: 'Like',
  unlike: 'Unlike',
  remove: 'Remove',
  confirmDelete: 'Delete User',
  confirmReset: 'Reset List',
  cancel: 'Cancel',
  delete: 'Delete',
  reset: 'Reset',
  errorMessage: 'Error',
  pleaseEnterName: 'Please enter user name',
  
  // Common
  userName: 'UserName',
  favorites: 'Favorites',
};

// Translations cho tiếng Việt
const viTranslations: Translations = {
  // Language Screen
  languageTitle: 'Cài đặt ngôn ngữ',
  currentLanguage: 'Ngôn ngữ hiện tại',
  switchLanguage: 'Chuyển đổi ngôn ngữ',
  english: 'Tiếng Anh',
  vietnamese: 'Tiếng Việt',
  
  // Home Screen
  homeTitle: 'Trang chủ',
  welcomeMessage: 'Chào mừng đến với ứng dụng Redux Toolkit!',
  featuresDescription: 'Chuyển đổi giữa các tab để khám phá tính năng:',
  counterFeature: '• Counter - Đếm số cơ bản',
  randomFeature: '• Random - Tạo số ngẫu nhiên',
  displayFeature: '• Display - Chế độ hiển thị List/Grid',
  favoritesFeature: '• Favorites - Quản lý người dùng yêu thích',
  languageFeature: '• Language - Chuyển đổi ngôn ngữ ứng dụng',
  
  // Counter Screen
  counterTitle: 'Ứng dụng đếm số',
  increment: '+',
  decrement: '-',
  
  // Random Numbers Screen
  randomTitle: 'Danh sách số ngẫu nhiên',
  generateNumbers: 'Tạo số',
  noNumbersYet: 'Chưa có số nào',
  
  // Display Mode Screen
  displayTitle: 'Chế độ hiển thị',
  listMode: 'Chế độ danh sách',
  gridMode: 'Chế độ lưới',
  
  // Favorites Screen
  favoritesTitle: 'Danh sách người dùng yêu thích',
  addUser: 'Thêm',
  addUserPlaceholder: 'Nhập tên người dùng mới',
  resetToInitial: 'Reset về trạng thái ban đầu',
  like: 'Thích',
  unlike: 'Bỏ thích',
  remove: 'Xóa',
  confirmDelete: 'Xóa người dùng',
  confirmReset: 'Reset danh sách',
  cancel: 'Hủy',
  delete: 'Xóa',
  reset: 'Reset',
  errorMessage: 'Lỗi',
  pleaseEnterName: 'Vui lòng nhập tên người dùng',
  
  // Common
  userName: 'Tên người dùng',
  favorites: 'Yêu thích',
};

// Export function để lấy translations theo ngôn ngữ
export const getTranslations = (language: Language): Translations => {
  return language === 'en' ? enTranslations : viTranslations;
};

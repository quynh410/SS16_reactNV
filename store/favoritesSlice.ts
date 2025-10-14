import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Định nghĩa interface cho tài khoản
export interface User {
  id: number;
  name: string;
  isFavorite: boolean;
}

// Định nghĩa state cho favorites
interface FavoritesState {
  users: User[];
}

// Dữ liệu mẫu - danh sách tài khoản
const initialUsers: User[] = [
  { id: 1, name: 'Nguyễn Văn A', isFavorite: false },
  { id: 2, name: 'Nguyễn Văn B', isFavorite: true },
  { id: 3, name: 'Nguyễn Văn C', isFavorite: false },
  { id: 4, name: 'Nguyễn Văn D', isFavorite: true },
  { id: 5, name: 'Trần Thị E', isFavorite: true },
];

// Khởi tạo state ban đầu
const initialState: FavoritesState = {
  users: initialUsers,
};

// Tạo favorites slice
const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    // Action để toggle trạng thái favorite của user
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const userId = action.payload;
      const user = state.users.find(user => user.id === userId);
      if (user) {
        user.isFavorite = !user.isFavorite;
      }
    },
    // Action để thêm user mới
    addUser: (state, action: PayloadAction<string>) => {
      const newUser: User = {
        id: Math.max(...state.users.map(u => u.id)) + 1,
        name: action.payload,
        isFavorite: false,
      };
      state.users.push(newUser);
    },
    // Action để xóa user
    removeUser: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter(user => user.id !== action.payload);
    },
    // Action để reset tất cả về trạng thái ban đầu
    resetFavorites: (state) => {
      state.users = initialUsers;
    },
  },
});

// Export actions
export const { toggleFavorite, addUser, removeUser, resetFavorites } = favoritesSlice.actions;

// Export reducer
export default favoritesSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';

// Định nghĩa kiểu dữ liệu cho chế độ hiển thị
export type DisplayMode = 'list' | 'grid';

// Định nghĩa state cho chế độ hiển thị
interface DisplayModeState {
  mode: DisplayMode;
}

// Khởi tạo state ban đầu
const initialState: DisplayModeState = {
  mode: 'list', // Mặc định là chế độ danh sách
};

// Tạo display mode slice
const displayModeSlice = createSlice({
  name: 'displayMode',
  initialState,
  reducers: {
    // Action để chuyển sang chế độ danh sách
    setListMode: (state) => {
      state.mode = 'list';
    },
    // Action để chuyển sang chế độ lưới
    setGridMode: (state) => {
      state.mode = 'grid';
    },
    // Action để chuyển đổi chế độ
    toggleMode: (state) => {
      state.mode = state.mode === 'list' ? 'grid' : 'list';
    },
  },
});

// Export actions
export const { setListMode, setGridMode, toggleMode } = displayModeSlice.actions;

// Export reducer
export default displayModeSlice.reducer;

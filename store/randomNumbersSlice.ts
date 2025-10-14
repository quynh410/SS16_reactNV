import { createSlice } from '@reduxjs/toolkit';

// Định nghĩa state cho danh sách số ngẫu nhiên
interface RandomNumbersState {
  numbers: number[];
}

// Khởi tạo state ban đầu
const initialState: RandomNumbersState = {
  numbers: [],
};

// Tạo random numbers slice
const randomNumbersSlice = createSlice({
  name: 'randomNumbers',
  initialState,
  reducers: {
    // Action để tạo danh sách số ngẫu nhiên
    generateNumbers: (state) => {
      // Tạo 4 số ngẫu nhiên từ 1 đến 100
      const newNumbers = [];
      for (let i = 0; i < 4; i++) {
        newNumbers.push(Math.floor(Math.random() * 100) + 1);
      }
      state.numbers = newNumbers;
    },
    // Action để xóa danh sách
    clearNumbers: (state) => {
      state.numbers = [];
    },
  },
});

// Export actions
export const { generateNumbers, clearNumbers } = randomNumbersSlice.actions;

// Export reducer
export default randomNumbersSlice.reducer;

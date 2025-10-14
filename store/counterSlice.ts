import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Định nghĩa interface cho state của counter
interface CounterState {
  value: number;
}

// Khởi tạo state ban đầu
const initialState: CounterState = {
  value: 0,
};

// Tạo counter slice
const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    // Action để tăng số
    increment: (state) => {
      state.value += 1;
    },
    // Action để giảm số
    decrement: (state) => {
      state.value -= 1;
    },
    // Action để reset số về 0
    reset: (state) => {
      state.value = 0;
    },
    // Action để tăng/giảm với số lượng tùy chỉnh
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

// Export actions
export const { increment, decrement, reset, incrementByAmount } = counterSlice.actions;

// Export reducer
export default counterSlice.reducer;

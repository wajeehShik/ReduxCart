import { createSlice } from '@reduxjs/toolkit';

const initialState = JSON.parse(localStorage.getItem('cart')) || [];

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const exist = state.find(item => item.id === product.id);
      if (exist) {
        return state.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      } else {
        return [...state, { ...product, quantity: 1 }];
      }
    },
    removeFromCart: (state, action) => state.filter(item => item.id !== action.payload),
    clearCart: () => [],
    increaseQuantity: (state, action) => state.map(item => item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item),
    decreaseQuantity: (state, action) => state.map(item => item.id === action.payload ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item),
  },
});

export const { addToCart, removeFromCart, clearCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;

export default cartSlice.reducer;

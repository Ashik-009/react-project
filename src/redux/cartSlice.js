import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Action 1: Add item to cart
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);
      
      if (existingItem) {
        // If it exists, just bump the quantity
        existingItem.quantity += 1;
      } else {
        // If new, add it with a quantity of 1
        state.items.push({ ...product, quantity: 1 });
      }
    },
    
    // Action 2: Update quantity (+ or -)
    updateQuantity: (state, action) => {
      // We expect action.payload to look like: { id: 1, amount: 1 } or { id: 1, amount: -1 }
      const { id, amount } = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        existingItem.quantity += amount;
        // Don't let quantity drop below 1
        if (existingItem.quantity < 1) {
          existingItem.quantity = 1;
        }
      }
    },

    // Action 3: Remove item entirely
    removeFromCart: (state, action) => {
      const idToRemove = action.payload;
      state.items = state.items.filter(item => item.id !== idToRemove);
    },

    // Action 4: Clear the entire cart (Added for Checkout!)
    clearCart: (state) => {
      state.items = [];
    },
  },
});

// Export the actions so our buttons can use them
export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;

// Export the reducer so the store can use it
export default cartSlice.reducer;
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

// 1. Helper function to load the cart from Local Storage
const loadFromLocalStorage = () => {
  try {
    const savedCart = localStorage.getItem('coffeeHouseCart');
    if (savedCart === null) {
      return undefined; // If nothing is saved, Redux will use your empty initial state
    }
    return JSON.parse(savedCart); // Convert the text back into a JavaScript object
  } catch (error) {
    console.error("Could not load cart from local storage", error);
    return undefined;
  }
};

// 2. Helper function to save the cart to Local Storage
const saveToLocalStorage = (state) => {
  try {
    const cartToSave = JSON.stringify(state); // Convert the JavaScript object into text
    localStorage.setItem('coffeeHouseCart', cartToSave);
  } catch (error) {
    console.error("Could not save cart to local storage", error);
  }
};

// 3. Configure the store
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  // Tell Redux to use the saved data as the starting point!
  preloadedState: {
    cart: loadFromLocalStorage() 
  }
});

// 4. Listen for ANY changes to the store, and save the new cart instantly
store.subscribe(() => {
  saveToLocalStorage(store.getState().cart);
});
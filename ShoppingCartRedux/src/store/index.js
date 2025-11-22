/**
 * @fileoverview this file sets up the central Redux store using Redux Toolkit
 *   the store combines all slices (reducers) into a single state tree
 * @author Horia Humaila
 * @author Carson Fujita
 * @version 1.0.0
 * @license GPL-3.0-or-later
 * @description Creates a central Redux store that combines the products reducer and cart reducer into one state tree
 *  The one call to configure store also added middleware for thunk and checking state mutation
 */
import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import cartReducer from './cartSlice';
// ============================================================================
// STORE CONFIGURATION
// ============================================================================
// configureStore automatically sets up:
// - Redux DevTools extension
// - Thunk middleware for async operations
// - Development checks for common mistakes
export const store = configureStore({
        reducer: {
                // Each slice gets its own section in the state tree
                products: productsReducer, // state.products
                cart: cartReducer, // state.cart
        },
        // Optional: Add middleware or modify default behavior
        // middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});
// ============================================================================
// TYPE DEFINITIONS (for TypeScript, optional for JavaScript)
// ============================================================================
// If using TypeScript, these types would be:
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;

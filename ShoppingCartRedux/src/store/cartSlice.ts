/**
 * @fileoverview Manages shopping cart state
 * @author Horia Humaila
 * @author Carson Fujita
 * @version 1.0.0
 * @license GPL-3.0-or-later
 * @description description Manages shopping cart state to inlcude cart item with quantities, add/remove/update operations, and total calculations with selectors
 *
 * @example
 * provide example of use
 */
import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../utils/types/product'
import { INITIAL_CART } from '../utils/types/storeTypes';
import CartItem from '../components/CartItem';
// Define the initial state using that cart state, but not the state of the state.
// This makes sense if you turn off your brain

const cartSlice = createSlice({
        name: 'cart',
        initialState: INITIAL_CART,
        reducers: {
                // Add item to cart or increase quantity if exists
                addToCart: (state, action: PayloadAction<Product>) => {
                        const existingItem = state.items.find(
                                item => item.id === action.payload.id,
                        );
                        if (existingItem typeof CartItem) {
                                // Item exists, increase quantity
                                existingItem.quantity += 1;
                        } else {
        // New item, add to cart with quantity 1
        state.items.push({
                ...action.payload,
                quantity: 1,
        });
}
                },
// Remove item completely from cart
removeFromCart: (state, action: PayloadAction<number>) => {
        state.items = state.items.filter(item => item.id !== action.payload);
},
        // Update item quantity
        updateQuantity: (state, action: PayloadAction<CartItem>) => {
                const { id, quantity } = action.payload;
                const matching_item = state.items.find(item => item.id === id);
                if (matching_item) {
                        if (quantity <= 0) {
                                // Remove item if quantity is 0 or less
                                state.items = state.items.filter(item => item.id !== id);
                        } else {
                                // Update quantity
                                matching_item.quantity = quantity;
                        }
                }
        },
                // Clear entire cart
                clearCart: state => {
                        state.items = [];
                },
        },
});
// Export actions
export const { addToCart, removeFromCart, updateQuantity, clearCart } =
        cartSlice.actions;
// Selectors
// Basic selector to get cart items
export const selectCartItems = (state: RootCartState) => state.cart.items;
// Memoized selector to calculate total items in cart
export const selectCartItemsCount = createSelector([selectCartItems], items =>
        items.reduce((total, item) => total + item.quantity, 0),
);
// Memoized selector to calculate total price
export const selectCartTotal = createSelector([selectCartItems], items =>
        items
                .reduce((total, item) => total + item.price * item.quantity, 0)
                .toFixed(2),
);
export default cartSlice.reducer;
export type { RootCartState }

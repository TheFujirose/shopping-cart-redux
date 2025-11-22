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
import productsReducer from './inventorySlice';
import cartReducer from './cartSlice';
import { api } from '../api/products';

// Configure the Redux store with our reduxers
export const store = configureStore({
	reducer: {
		// Add generated RTK Query "API Slice" caching reducer
		[api.reducerPath]: api.reducer,
		// Each key here becomes a branch in our state tree
		products: productsReducer, // state.products
		cart: cartReducer, // state.cart
	},
	// Add the RTK Query API middleware
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(api.middleware),
});

export type Store = typeof store;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

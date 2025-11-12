/**
 * @fileoverview Manages the state for products
 * @author Horia Humaila
 * @author Carson Fujita
 * @version 1.0.0
 * @license GPL-3.0-or-later
 * @description creates a redux thunk that manages loading state, product list, error handing, and async fetching
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface Product {
	id: number
	title: string
	price: number
	description: string
	image: string
}

export type { Product };

// Async thunk for fetching products from API
// createAsyncThunk handles the promise lifecycle automatically
export const fetchProducts = createAsyncThunk(
	'products/fetchProducts', // Action type prefix
	async () => {
		const response = await axios.get('/products')
		return response.data;
	},
);
// Create the products slice
const productsSlice = createSlice({
	name: 'products',
	initialState: {
		items: [],
		// Array of product objects
		loading: false,
		// Loading state for UI feedback
		error: null,
		// Error message if fetch fails
	},
	reducers: {
		// Regular reducers (none needed for this example)
	},
	extraReducers: builder => {
		// Handle async action states
		builder
			// When fetch starts
			.addCase(fetchProducts.pending, state => {
				state.loading = true;
				state.error = null;
			})
			// When fetch succeeds
			.addCase(fetchProducts.fulfilled, (state, action) => {
				state.loading = false;
				state.items = action.payload;
			})
			// When fetch fails
			.addCase(fetchProducts.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message;
			});
	},
});
export default productsSlice.reducer;

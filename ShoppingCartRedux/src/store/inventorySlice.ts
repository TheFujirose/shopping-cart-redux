/**
 * @fileoverview Manages the inventory state
 * @author Horia Humaila
 * @author Carson Fujita
 * @version 1.0.0
 * @license GPL-3.0-or-later
 * @description creates a redux thunk that manages loading state, product list, error handing, and async fetching
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Product, Inventory } from '../utils/types/'
import { example } from '../utils/tester';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';


// Async thunk for fetching products from API
// createAsyncThunk handles the promise lifecycle automatically
export const fetchProducts = createAsyncThunk<Product[]>(
        'products/fetchProducts', // Action type prefix
        async (_, { rejectWithValue }) => {
                //fake api call
                const response = await new Promise<Product[]>(() =>
                        setTimeout(() => {
                                return example;
                        }, 100));
                if (!response) {
                        return rejectWithValue("Failed to get Inventory")
                }
                return response;
        },
);

// Create the products slice
const inventorySlice = createSlice({
        name: 'inventory',
        initialState: initialInventory,
        reducers: {
                // Regular reducers (none needed for this example)
        },
        extraReducers: builder => {
                // Handle async action states
                builder
                        // When fetch starts
                        .addCase(fetchProducts.pending, state => {
                                state.loading = true;
                                state.error = <FetchBaseQueryError>{};
                        })
                        // When fetch succeeds
                        .addCase(fetchProducts.fulfilled, (state, action) => {
                                state.loading = false;
                                state.items = action.payload ? action.payload : [];
                        })
                        // When fetch fails
                        .addCase(fetchProducts.rejected, (state, action) => {
                                state.loading = false;
                                state.error = action.error;
                        });
        },
});

export default inventorySlice.reducer;
export type { Product };

/**
 * @fileoverview Description of file purpose and contents
 * @author Horia Humaila 
 * @author Carson Fujita 
 * @version 1.0.0
 * @license GPL-3.0-or-later
 * @description description but more detailed
 *
 * @example
 * provide example of use
 */
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Product } from '../store/productSlice'

export const api = createApi({
	reducerPath: 'api',
	baseQuery: fetchBaseQuery({
		// Fill in your own server starting URL here
		baseUrl: '/productApi'
	}),
	endpoints: builder => ({
		// A query endpoint with no arguments
		getProducts: builder.query<Product[], void>({
			query: () => '/products'
		}),
	})
})

export const { useGetProductsQuery } = api

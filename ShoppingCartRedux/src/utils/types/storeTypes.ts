/**
 * @fileoverview Provides Root State types for the rest of the app
 * @author Horia Humaila
 * @author Carson Fujita
 * @version 1.0.0
 * @license GPL-3.0-or-later
 */

//Use for Type safe error handling
import { SerializedError } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

// import objects
import { Product } from "./product"
import { CartItem } from "./cartItem";

/**
 * @description the Inventory state of all Products in Inventory
 */
interface Inventory {
        items: Array<Product>,
        loading: boolean,
        error: FetchBaseQueryError | SerializedError | undefined,
        //When using fetchBaseQuery, the error property returned from a hook will have the type FetchBaseQueryError | SerializedError | undefined
}

/*
 * @description inital inventory of the Inventory
 */
const INITIAL_INVENTORY: Inventory = {
        items: [],
        loading: false,
        error: undefined,
}

/**
 * This parses a json into a Inventory.
 * Do not reccomend
 */
const parseInventory = (jsonString: string) => {
        // NOTE this assertion will fail if not perfect. changes need to be made to ensure this doesn't happen
        // Unfortunately this is a lab and this hack is the best solution because I have already
        // gone too far
        const inventory = JSON.parse(jsonString) as Inventory;
        return inventory;

}

/* --- Cart State ---*/

/**
 * @description The state of CartItems
*/
interface Cart {
        items: Array<CartItem>
}

/**
 * @description Inital State of the Cart
*/
const INITIAL_CART: Cart = {
        items: []
}

export { INITIAL_INVENTORY, INITIAL_CART, parseInventory }
export type { Product, Cart, CartItem, Inventory };

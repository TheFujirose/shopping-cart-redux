/**
 * @fileoverview provides example testing data
 * @author Horia Humaila
 * @author Carson Fujita
 * @version 1.0.0
 * @license GPL-3.0-or-later
 * @description description Manages shopping cart state to inlcude cart item with quantities, add/remove/update operations, and total calculations with selectors
 *
 * @example
 * provide example of use
 */
import type { Product } from "./types/product"

// Example Items
const smartphone: Product = {
        id: 1,
        title: 'Smartphone',
        price: 699.99,
        description: 'Latest model with 5G',
        image: 'https://via.placeholder.com/150',
};

const laptop: Product = {
        id: 2,
        title: 'Laptop',
        price: 1299.99,
        description: 'Powerful laptop for professionals',
        image: 'https://via.placeholder.com/150',
};

export const example = [smartphone, laptop]

import { Product } from "./product"
/**
* @description Represents a Product in a Cart
* @class
* @author Carson Fujita 
* @version 1.0.0
*/
export class CartItem extends Product {

        /**
         * The quanitity of this Product in the Cart
         * @type {number}
        */
        quanitity: number;

        /**
         * Initializes a new Product with specified ID, title, and price (dollar).
        * @param id The final ID number
        * @param title the title/name
        * @param price the price //TODO make prices by currency
        */
        constructor(id: number, title: string, price: number) {
                super(id, title, price)
                this.quanitity = 0;
        }

}

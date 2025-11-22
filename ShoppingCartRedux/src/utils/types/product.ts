/**
 * @description Represents a product in a shop
 * @class
 * @author Carson Fujita
 * @version 1.0.0
 */
export class Product {
        readonly id: number;
        title: string;
        price: number;
        description: string;
        image: string;

        /**
         * Initializes a new Product with specified ID, title, and price (dollar).
        * @param id The final ID number
        * @param title the title/name
        * @param price the price //TODO make prices by currency
        */
        constructor(id: number, title: string, price: number) {
                this.id = id;
                this.title = title;
                this.price = price;
                this.description = "No description provided.";
                //set to placeholder
                this.image = "/placeholder.png";
        }
}

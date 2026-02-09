export default class ProductManager {
    constructor() {
        this.products = [];
    }

    findByType(type) {
        if (type === "all") {
            return this.products;
        } else {
            return this.products.filter(product => product.type.toLowerCase() === type.toLowerCase());
        }
    }
}
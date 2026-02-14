export default class ProductRepository {

    constructor(dao) {
        this.dao= dao;
    }

    getProducts() {
        return this.dao.getAll();
    }

    getProductById(id) {
        return this.dao.getById(id);
    }

    createProduct(product) {
        return this.dao.create(product);
    }

    updateProduct(id){
        return this.dao.delete(id);
    }
}
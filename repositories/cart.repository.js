import CartDAO from "../dao/cart.dao.js";

export default class CartRepository {
    constructor() {
        this.dao = new CartDAO();
    }

    getCarts = async () => {
        return await this.dao.getAll();
    };

    getCartById = async (id) => {
        return await this.dao.getById(id);
    };

    createCart = async (id) => {
        return await this.dao.create(id, data);
    };

    updateCart = async (id, data) => {
        return await this.dao.update(id, data);
    };

    deleteCart = async (id) => {
        return await this.dao.delete(id);
    };
}
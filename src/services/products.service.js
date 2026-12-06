import * as productsModel from "../models/products.model.js";

export async function getAllProducts() {
	return await productsModel.getAllProducts();
}

export async function getProductById(id) {
	return await productsModel.getProductById(id);
}

export async function createProduct(productData) {
	return await productsModel.createProduct(productData);
}

export async function deleteProduct(id) {
	return await productsModel.deleteProduct(id);
}

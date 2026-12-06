import * as productsService from "../services/products.service.js";

export async function getAllProducts(req, res) {
	try {
		const products = await productsService.getAllProducts();
		res.status(200).json(products);
	} catch (error) {
		res.status(500).json({ error: "Error al obtener los productos" });
	}
}

export async function getProductById(req, res) {
	try {
		const { id } = req.params;
		const product = await productsService.getProductById(id);

		if (!product) {
			return res.status(404).json({ error: "Producto no encontrado" });
		}

		res.status(200).json(product);
	} catch (error) {
		res.status(500).json({ error: "Error al obtener el producto" });
	}
}

export async function createProduct(req, res) {
	try {
		const { title, name, price, category, description } = req.body || {};
		const productTitle = typeof title === "string" ? title.trim() : typeof name === "string" ? name.trim() : "";

		if (!productTitle || price === undefined || !category) {
			return res.status(400).json({
				error: "Los campos title, price y category son obligatorios",
			});
		}

		const numericPrice = Number(price);
		if (!Number.isFinite(numericPrice) || numericPrice < 0) {
			return res.status(400).json({
				error: "El campo price debe ser un número válido mayor o igual a 0",
			});
		}

		const productData = {
			title: productTitle,
			price: numericPrice,
			category: String(category).trim(),
			description: description ? String(description).trim() : "",
		};

		const createdProduct = await productsService.createProduct(productData);
		res.status(201).json(createdProduct);
	} catch (error) {
		res.status(500).json({ error: "Error al crear el producto" });
	}
}

export async function deleteProduct(req, res) {
	try {
		const { id } = req.params;
		const deleted = await productsService.deleteProduct(id);

		if (!deleted) {
			return res.status(404).json({ error: "Producto no encontrado" });
		}

		res.status(200).json({ message: "Producto eliminado correctamente", id });
	} catch (error) {
		res.status(500).json({ error: "Error al eliminar el producto" });
	}
}

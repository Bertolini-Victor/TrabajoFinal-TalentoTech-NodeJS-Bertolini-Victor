import { Router } from "express";
import {
	getAllProducts,
	getProductById,
	createProduct,
	deleteProduct,
} from "../controllers/products.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/create", authenticate, createProduct);
router.delete("/:id", authenticate, deleteProduct);

export default router;

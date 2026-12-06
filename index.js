import "dotenv/config";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import productsRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/products", productsRoutes);
app.use("/auth", authRoutes);

app.use((req, res) => {
	res.status(404).json({ error: "Ruta no encontrada" });
});

app.listen(PORT, () => {
	console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

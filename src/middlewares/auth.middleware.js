import { verifyToken } from "../config/jwt.js";

export function authenticate(req, res, next) {
	const authHeader = req.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		return res.status(401).json({ error: "Token de autenticación requerido" });
	}

	const token = authHeader.split(" ")[1];

	try {
		const decoded = verifyToken(token);
		req.user = decoded;
		next();
	} catch (error) {
		return res.status(403).json({ error: "Token inválido o expirado" });
	}
}

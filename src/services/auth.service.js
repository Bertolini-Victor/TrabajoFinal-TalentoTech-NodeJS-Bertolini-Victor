import { generateToken } from "../config/jwt.js";

export async function login(email, password) {
	const adminEmail = process.env.ADMIN_EMAIL;
	const adminPassword = process.env.ADMIN_PASSWORD;

	if (!adminEmail || !adminPassword) {
		throw new Error("Credenciales de administrador no configuradas");
	}

	if (email !== adminEmail || password !== adminPassword) {
		return null;
	}

	return generateToken({ email, role: "admin" });
}

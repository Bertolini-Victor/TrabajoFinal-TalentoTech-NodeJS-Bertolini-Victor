import * as authService from "../services/auth.service.js";

export async function login(req, res) {
	try {
		const { email, password } = req.body || {};

		if (!email || !password) {
			return res.status(400).json({
				error: "Se requieren email y contraseña",
			});
		}

		const token = await authService.login(email, password);

		if (!token) {
			return res.status(401).json({
				error: "Credenciales inválidas",
			});
		}

		res.status(200).json({ token, type: "Bearer" });
	} catch (error) {
		res.status(500).json({ error: "Error al iniciar sesión" });
	}
}

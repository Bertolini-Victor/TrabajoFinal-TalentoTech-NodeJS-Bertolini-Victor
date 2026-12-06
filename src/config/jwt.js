import jwt from "jsonwebtoken";

const getSecret = () => {
	const secret = process.env.JWT_SECRET;
	if (!secret) {
		throw new Error("JWT_SECRET no está definido en las variables de entorno");
	}
	return secret;
};

export function generateToken(payload) {
	const expiresIn = process.env.JWT_EXPIRES_IN || "1h";
	return jwt.sign(payload, getSecret(), { expiresIn });
}

export function verifyToken(token) {
	return jwt.verify(token, getSecret());
}

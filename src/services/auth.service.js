export async function login(email, password) {
	const adminEmail = process.env.ADMIN_EMAIL;
	const adminPassword = process.env.ADMIN_PASSWORD;

	if (email !== adminEmail || password !== adminPassword) {
		return null;
	}

	return null;
}

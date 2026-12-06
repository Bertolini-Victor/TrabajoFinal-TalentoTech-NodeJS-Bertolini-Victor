import {
	collection,
	getDocs,
	getDoc,
	addDoc,
	deleteDoc,
	doc,
} from "firebase/firestore";
import { db } from "../config/firebase.js";

const productsCollection = collection(db, "products");

export async function getAllProducts() {
	const snapshot = await getDocs(productsCollection);
	return snapshot.docs.map((item) => ({
		id: item.id,
		...item.data(),
	}));
}

export async function getProductById(id) {
	const docRef = doc(db, "products", id);
	const snapshot = await getDoc(docRef);

	if (!snapshot.exists()) {
		return null;
	}

	return {
		id: snapshot.id,
		...snapshot.data(),
	};
}

export async function createProduct(productData) {
	const docRef = await addDoc(productsCollection, productData);
	return {
		id: docRef.id,
		...productData,
	};
}

export async function deleteProduct(id) {
	const docRef = doc(db, "products", id);
	const snapshot = await getDoc(docRef);

	if (!snapshot.exists()) {
		return false;
	}

	await deleteDoc(docRef);
	return true;
}

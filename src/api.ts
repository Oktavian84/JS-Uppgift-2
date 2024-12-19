import { Apidata } from "./products.type.ts";
// import { Product } from "./products.type.ts";

const BASE_API = "https://www.bortakvall.se/api/v2"

export const getProducts = async () => {
	const res = await fetch(`${BASE_API}/products`);
	if (!res.ok) {
		throw new Error(`Could not fetch todos. Status code was: ${res.status} ${res.statusText}`);
	}
  
	const data: Apidata = await res.json();

	return data.data;
}

// const getProductsId = async () => {
// 	const res = await fetch(`${BASE_API}/products`);
// 	if (!res.ok) {
// 		throw new Error(`Could not fetch todos. Status code was: ${res.status} ${res.statusText}`);
// 	}
  
// 	const data: Apidata = await res.json();

// 	return data.data;
// }
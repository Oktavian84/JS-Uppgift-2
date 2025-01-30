import { Apidata, ApiDataOrderRespons, ApiDataProduct, orderData } from "./products.type.ts";

const BASE_API = "https://www.bortakvall.se/api/v2"

export const getProducts = async () => {
	const res = await fetch(`${BASE_API}/products`);
	if (!res.ok) {
		throw new Error(`Could not fetch the data. Status code was: ${res.status} ${res.statusText}`);
	}
  
	const data: Apidata = await res.json();

	return data.data;
}


export const getProductsId = async (id: number) => {
	const res = await fetch(`${BASE_API}/products/${id}`);
	if (!res.ok) {
		throw new Error(`Could not fetch the data. Status code was: ${res.status} ${res.statusText}`);
	}
  
	const data: ApiDataProduct = await res.json();

	return data.data;
}

export const sendOrder = async (orderData: orderData) => {
	const res = await fetch("https://www.bortakvall.se/api/v2/users/69/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });
	  if(!res.ok) {
		throw new Error(`Could not send the data. Status code was: ${res.status} ${res.statusText}`)
	  }
	  const data: ApiDataOrderRespons = await res.json();

	  return data;
}
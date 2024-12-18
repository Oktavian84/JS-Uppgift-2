import "bootstrap/dist/css/bootstrap.css";
import "./style.css";

const BASE_API = "https://www.bortakvall.se/api/v2"

interface Product {
  id?: number;
  name: string;
  price: number;
  images: {
    thumbnail?: string;
    large?: string;
  };
  stock_status: string;
  stock_quantity?: number;
}


interface Apidata {
  status: string;
  data: Product[];
}

const getProducts = async () => {
	const res = await fetch(`${BASE_API}/products`);
	if (!res.ok) {
		throw new Error(`Could not fetch todos. Status code was: ${res.status} ${res.statusText}`);
	}
  
  const data: Apidata = await res.json();
  console.log(data);

	return data.data;
}


const renderProducts = async () => {
 
  try {
    const products: Product[] = await getProducts();
    console.log(products);

    const div = document.querySelector("#cards")!;
    div.innerHTML = products.map(product => {
		return `
      <div class="card" style="width: 18rem;">
        <img src="https://www.bortakvall.se/${product.images.thumbnail}" class="card-img-top" alt="Bild på ${product.name}">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
        </div>
        <ul class="list-group list-group-flush">
          <li class="list-group-item">${product.price} kr</li>
          <li class="list-group-item">${product.stock_status}</li>
        </ul>
        <div class="card-body">
          <button class="btn btn-primary">Add</button>
        </div>
      </div>
        `
    }).join("");
  
  } catch (error) {
    console.error("Fel vid hämtning av produkter:", error);
  }
};

renderProducts();
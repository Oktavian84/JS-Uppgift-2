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
      <div class="card col-8 m-3" style="width: 18rem;">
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


const korgEl = document.querySelector("#korg") as HTMLDivElement
const collapseBtnEl = document.querySelector("#collapseBtn") as HTMLButtonElement
const kassaBtn = document.querySelector("#kassaBtn") as HTMLButtonElement
const buyPage = document.querySelector("#buyPage") as HTMLDivElement
const kundkorgEl = document.querySelector("#kundkorg") as HTMLDivElement

collapseBtnEl.addEventListener("click", () => {
    kundkorgEl.classList.remove("hide")
    korgEl.innerHTML = `
    <div class="d-flex flex-column">
    <div class="list-group-item d-flex justify-content-between ">
    <img src="src/imges/img1.jpg" alt="en bild som är 300 gånger 300" class="w-25 m-2 ">
    <div class="d-flex flex-column justify-content-between">
	<p class="">Gott och Blandat</p>
    <p class="m-2 rounded-3 border border-white">1</p>
    </div>
    <div class="d-flex flex-column justify-content-between">
    <button class="btn btn-sm float-end" aria-label="Delete d-flex align-items-start">🗑️</button>
	<p class="p-2">Pris: 20kr</p>
    </div>
    </div>    
	<hr>
         
	`
})

kassaBtn.addEventListener("click", () => {
  kundkorgEl.classList.add("hide")
    buyPage.innerHTML = `<div class="d-flex flex-column mt-3">
    <div class="list-group-item d-flex justify-content-center w-50 ">
    <img src="src/imges/img1.jpg" alt="en bild som är 300 gånger 300" class="w-25 m-2 ">
    <div class="d-flex flex-column justify-content-between">
				<p class="">Gott och Blandat</p>
                <p class="m-2 rounded-3 border border-black">
                    1
                </p>
          </div>
                        <div class="d-flex flex-column justify-content-between">
    <button class="btn btn-sm float-end" aria-label="Delete d-flex align-items-start">🗑️</button>
	    <p class="p-2">Pris: 20kr</p>
        </div>
     </div>    
	<hr>`
})



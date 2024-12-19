import "bootstrap/dist/css/bootstrap.css";
import "./style.css";
import { getProducts } from "./api.ts"
import { Product } from "./products.type.ts"


interface CartItem extends Product {
  quantity: number;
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
          <li class="list-group-item">Pris: ${product.price} kr</li>
          <li class="list-group-item">Produkt: ${product.stock_status}</li>
        </ul>
        <div class="card-body">
          <button class="btn btn-primary">Info</button>
          <button class="btn btn-primary buy-btn" data-id="${product.id}">Köp</button>
        </div>
      </div>
        `
    }).join("");

    const buyButtons = document.querySelectorAll(".buy-btn");
      buyButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
      const productId = Number((e.target as HTMLButtonElement).getAttribute("data-id"));
      addToCart(Number(productId));
    });
  });
  
  } catch (error) {
    console.error("Fel vid hämtning av produkter:", error);
  }
};

renderProducts();

const kassaBtn = document.querySelector("#kassaBtn") as HTMLButtonElement
const buyPage = document.querySelector("#buyPage") as HTMLDivElement
const kundkorgEl = document.querySelector("#kundkorg") as HTMLDivElement

kassaBtn.addEventListener("click", () => {
  kundkorgEl.classList.add("hide")
    buyPage.innerHTML = `
    <div class=" d-flex justify-content-between">
    <div>
    <img src="src/imges/img1.jpg" alt="en bild som är 300 gånger 300" class="w-50 m-2 ">
			<p class="">Gott och Blandat</p>
      </div>
      <div class="m-3">
      <p class="m-2 rounded-3 border border-black d-flex justify-content-center"> 1 </p>
        <button class="btn btn-sm " aria-label="Delete ">🗑️</button>
        <p class="p-2" >Pris: 20kr</p>
    </div>
    </div>    
    <hr>
    <p>Totala Summan:<p>
  `
})



const getCart = (): CartItem[] => {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

const updateCart = (cart: CartItem[]): void => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const addToCart = (productId: number): void => {
  if (!productId) return;
  const cart = getCart();
  
  getProducts().then((products) => {
    const product = products.find(p => p.id === productId);
    
    if (product && product.id !== undefined) {
      const existingProductIndex = cart.findIndex(item => item.id === product.id);
      
      if(existingProductIndex !== -1) {
        cart[existingProductIndex!].quantity += 1;
      } else {
        cart.push({...product, quantity: 1});
      }
      
      updateCart(cart);
      renderCart();

      const collapseBtn = document.querySelector("#collapseBtn") as HTMLButtonElement;
      const collapseExample = document.querySelector("#collapseExample") as HTMLElement;
      
      if (collapseBtn && collapseExample) {
        collapseExample.classList.add("show");
        collapseBtn.setAttribute("aria-expanded", "true");
        collapseBtn.classList.remove("collapsed");
      }

    }
  });
};

const renderCart = () => {
  const cart: CartItem[] = getCart();
  const korg = document.querySelector("#korg") as HTMLDivElement;

  korg.innerHTML = "";
  
  cart.forEach(item => {
    getProducts().then((products) => {
      const product = products.find (p => p.id === item.id);
     
      if (product) {
        korg.innerHTML += `
          <div class="d-flex justify-content-between">
          <img src="https://www.bortakvall.se/${item.images.thumbnail}" alt="Product image" class="w-25 m-2">
          <div class="d-flex flex-column justify-content-between">
          <p>${item.name}</p>
          <p class="m-2 rounded-3 border border-black d-flex justify-content-center">${item.quantity}</p>
          </div>
          <div class="d-flex flex-column justify-content-between">
          <button class="btn btn-sm float-end" aria-label="Delete">🗑️</button>
          <p class="p-2">Pris: ${item.price * item.quantity} kr</p>
          </div>
          </div>
          <hr>
          `;
        }
        
      });
    });
    
};
renderCart();
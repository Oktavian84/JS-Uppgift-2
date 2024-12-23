import "bootstrap/dist/css/bootstrap.css";
import "./style.css";
import { getProducts, getProductsId } from "./api.ts"
import { Product } from "./products.type.ts"


interface CartItem extends Product {
  quantity: number;
}

const renderProducts = async () => {

  try {
    const products: Product[] = await getProducts();
    const cards = document.querySelector("#cards")!;
    cards.innerHTML = products.map(product => {
      return `
      <div class="card col-8 m-3" style="width: 18rem;">
        <img src="https://www.bortakvall.se/${product.images.thumbnail}" class="card-img-top" alt="Bild på ${product.name}">
        <div class="card-body">
          <h5 class="card-title text-center">${product.name}</h5>
        </div>
        <ul class="list-group list-group-flush">
          <li class="list-group-item text-center">Pris: ${product.price} kr</li>
          <li class="list-group-item text-center">Produkt: ${product.stock_status}</li>
        </ul>
        <div class="card-body">
          <button class="btn btn-primary info-btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasWithBothOptions" aria-controls="offcanvasWithBothOptions" data-id="${product.id}">Info</button>
          <button class="btn btn-danger buy-btn" data-id="${product.id}">Köp</button>
        </div>
      </div>
        `
    }).join("");

    const infoButtons = document.querySelectorAll(".info-btn");
    infoButtons.forEach((button) => {
    button.addEventListener("click", async (e) => {
    const productId = Number((e.target as HTMLButtonElement).getAttribute("data-id"));
    const products: Product[] = await getProductsId(productId)
    const productsInfo = document.querySelector<HTMLDivElement>(".offcanvas-body")!;
    productsInfo.innerHTML = "";
    console.log (products);
  });
});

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
const kassaEl = document.querySelector<HTMLDivElement>("#kassa")



kassaBtn.addEventListener("click", () => {
  kundkorgEl.classList.add("hide")
  kassaEl?.classList.remove("hide")
  const div = document.querySelector("#cards")!;
  div.classList.add("hide")
  buyPage.innerHTML = `
  <div class="d-flex justify-content-between">
  <div>
  <img src="src/imges/img1.jpg" alt="en bild som är 300 gånger 300" class="h-25 m-2 ">
  <p class="">Gott och Blandat</p>
  </div>
  <div class="m-3">
  <p class="m-2 rounded-3 border border-black d-flex justify-content-center"> 1 </p>
  <button class="btn btn-sm " aria-label="Delete ">🗑️</button>
  <p class="p-2" >Pris: 20kr</p>
  </div>
  </div>    
  <div>
  <p>Totala Summan:<p>
  </div>
  <hr>
  
  <div class="card card-body text-center">

  <h2>Personuppgifter</h2>
  <hr>
  
  <form id="skickaOrder">
  
  <label for="inputNamn" class="form-label">*Namn</label>
  <input type="text" class="form-control" id="inputNamn" placeholder="Namn">
  
  
  
  <label for="inputAdress" class="form-label">*Adress</label>
  <input type="text" class="form-control" id="inputAddress" placeholder="Adress">
  
  
  <label for="inputPostnr" class="form-label">*Postnummer</label>
  <input type="number" class="form-control" id="inputPostnr" placeholder="Postnummer">
  
  <label for="inputOrt" class="form-label">*Ort</label>
  <input type="text" class="form-control" id="inputOrt" placeholder="Ort">
  
  <label for="inputTel" class="form-label">Telefon</label>
  <input type="tel" class="form-control" id="inputTel" placeholder="Telefon">


  
  
  <label for="inputEpost" class="form-label mt-2">*E-post</label>
  <input type="email" class="form-control" id="inputEpost" placeholder="E-post">
  
  
  
  <button type="submit" class="btn btn-primary m-2">Skicka din order</button>
  </form>

  <div id="errorMeddelande"></div>
  </div>
  
  `
  const skickaOrder = document.querySelector<HTMLFormElement>("#skickaOrder")
  const inputNamnEl = document.querySelector<HTMLInputElement>("#inputNamn")
  const inputAdressEl = document.querySelector<HTMLInputElement>("#inputAddress")
  const inputPostnrEl = document.querySelector<HTMLInputElement>("#inputPostnr")
  const inputOrtEl = document.querySelector<HTMLInputElement>("#inputOrt")
  const inputEpostEl = document.querySelector<HTMLInputElement>("#inputEpost") 
  const errorMeddelandeEl = document.querySelector<HTMLDivElement>("#errorMeddelande")
    
     
  
   
      
      skickaOrder?.addEventListener('submit', (e: Event) =>{
        
        
        e.preventDefault();
        
        
        const name = inputNamnEl?.value.trim()
        const adress = inputAdressEl?.value.trim()
        const postnr = inputPostnrEl?.value.trim()
        const ort = inputOrtEl?.value.trim()
        const epost = inputEpostEl?.value.trim()
        
        let felMsg:string [] = []
  
        if(!name){
          felMsg.push("Du behöver skriva in ditt namn")
        }
        if(!adress){
          felMsg.push("Du behöver skriva in din adress")
        }
        if(!postnr){
          felMsg.push("Du behöver skriva in ditt postnummer ")
        }
        if(postnr!.length < 6){
          felMsg.push("Kontrollera ditt postnummer")
        }
        if(!ort){
          felMsg.push("Du måste fylla i din ort")
        }
        if(!epost){
          felMsg.push("Du måste skriva in din email")
        }
         
        if(felMsg.length > 0){

          errorMeddelandeEl!.innerHTML = "<ul>" + felMsg.map(msg => `<li>${msg}</li>`).join("") + "</ul>"
        }else{
          alert("klart")
        }
       
        console.log(name)
        console.log(adress)
        console.log(postnr)
        console.log(ort)
        console.log(epost)
          
  
                
      })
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
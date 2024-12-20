import "bootstrap/dist/css/bootstrap.css";
import "./style.css";
import { getProducts } from "./api.ts"
import { Product } from "./products.type.ts"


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
          <button class="btn btn-primary">Köp</button>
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
const kassaEl = document.querySelector<HTMLDivElement>("#kassa")

collapseBtnEl.addEventListener("click", () => {
  kundkorgEl.classList.remove("hide")
  korgEl.innerHTML = `
  <div class="d-flex justify-content-between ">
  <img src="src/imges/img1.jpg" alt="en bild som är 300 gånger 300" class="w-25 m-2 ">
  <div class="d-flex flex-column justify-content-between">
	<p class="">Gott och Blandat</p>
  <p class="m-2 rounded-3 border border-black d-flex justify-content-center">1</p>
  </div>
  <div class="d-flex flex-column justify-content-between">
  <button class="btn btn-sm float-end" aria-label="Delete">🗑️</button>
	<p class="p-2">Pris: 20kr</p>
  </div>
  </div>    
  <hr>
  <p>Totala Summan:<p>
	`
})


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
  
  <div class="card card-body">
  
  <form id="skickaOrder">
  
  <label for="inputNamn" class="form-label">Namn</label>
  <input type="text" class="form-control" id="inputNamn" placeholder="Namn">
  
  
  
  <label for="inputAdress" class="form-label">Adress</label>
  <input type="text" class="form-control" id="inputAddress" placeholder="Adress">
  
  
  <label for="inputPostnr" class="form-label">Postnummer</label>
  <input type="number" class="form-control" id="inputPostnr" placeholder="Postnummer">
  
  <label for="inputOrt" class="form-label">Ort</label>
  <input type="text" class="form-control" id="inputOrt" placeholder="Ort">
  
  <label for="inputTel" class="form-label">Telefon</label>
  <input type="tel" class="form-control" id="inputTel" placeholder="Telefon">


  
  
  <label for="inputEpost" class="form-label mt-2">E-post</label>
  <input type="email" class="form-control" id="inputEpost" placeholder="E-post">
  
  
  
  <button type="submit" class="btn btn-primary m-2">Skicka din order</button>
  </form>

  <div id="errorMeddelande"></div>
  </div>
  
  `
  const skickaOrder = document.querySelector<HTMLFormElement>("#skickaOrder")
  const inputNamnEl = document.querySelector<HTMLInputElement>("#inputNamn")
  const inputAdressEl = document.querySelector<HTMLInputElement>("#inputAdress")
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
          felMsg.push("Du behöver skriva in ditt postnummer")
        }
        if(!ort){
          felMsg.push("Du måste fylla i din ort")
        }
        if(!epost){
          felMsg.push("Du måste skriva in din email")
        }else{
          alert("klart")
        }
         

        errorMeddelandeEl!.innerHTML = "<ul>" + felMsg.map(msg => `<li>${msg}</li>`).join("") + "</ul>"
       
          
  
                
      })
})







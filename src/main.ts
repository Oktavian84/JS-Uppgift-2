import "bootstrap/dist/css/bootstrap.css";
import "./style.css";

const korgEl = document.querySelector("#korg") as HTMLDivElement
const collapseBtnEl = document.querySelector("#collapseBtn") as HTMLButtonElement
const kassaBtn = document.querySelector("#kassaBtn") as HTMLButtonElement
const buyPage = document.querySelector("#buyPage") as HTMLDivElement

collapseBtnEl.addEventListener("click", () => {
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
    buyPage.innerHTML = `<div class="d-flex flex-column mt-3">
    <div class="list-group-item d-flex justify-content-between ">
    <img src="src/imges/img1.jpg" alt="en bild som är 300 gånger 300" class="w-25 m-2 ">
    <div class="d-flex flex-column">
				<p class="">Gott och Blandat</p>
                <p class="m-2 rounded-3 border border-black">
                    1
                </p>
          </div>
                        <div class="d-flex flex-column">
    <button class="btn btn-sm float-end" aria-label="Delete d-flex align-items-start">🗑️</button>
	    <p class="p-2">Pris: 20kr</p>
        </div>
     </div>    
	<hr>`
})
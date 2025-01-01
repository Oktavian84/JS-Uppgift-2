import "bootstrap/dist/css/bootstrap.css";
import "./style.css";
import { getProducts, getProductsId } from "./api.ts";
import { Product, orderData } from "./products.type.ts";

const home = document.querySelector("#home") as HTMLButtonElement;
const itemCounter = document.querySelector(".counter-container") as HTMLDivElement;
const errormsg = document.querySelector("#error-container") as HTMLDivElement;
const cards = document.querySelector("#cards") as HTMLDivElement;
const productsInfo = document.querySelector(".offcanvas-body") as HTMLDivElement;
const skickaOrder = document.querySelector("#skickaOrder") as HTMLFormElement;
const inputFirstNameEl = document.querySelector("#inputFirstName") as HTMLInputElement;
const inputLastNameEl = document.querySelector("#inputLastName") as HTMLInputElement;
const inputAdressEl = document.querySelector("#inputAddress") as HTMLInputElement;
const inputPostnrEl = document.querySelector("#inputPostnr") as HTMLInputElement;
const inputOrtEl = document.querySelector("#inputOrt") as HTMLInputElement;
const inputEpostEl = document.querySelector("#inputEpost") as HTMLInputElement;
const errorMeddelandeEl = document.querySelector("#errorMeddelande") as HTMLDivElement;
const kassaBtn = document.querySelector("#kassaBtn") as HTMLButtonElement;
const kundkorgEl = document.querySelector("#kundkorg") as HTMLDivElement;
const kassaEl = document.querySelector(".kassa") as HTMLDivElement;
const korg = document.querySelector("#varukorgKassa") as HTMLDivElement;
const total = document.querySelector("#total") as HTMLDivElement;
const btnkassa = document.querySelector("#orderBtn") as HTMLButtonElement;
const collapseBtn = document.querySelector("#collapseBtn") as HTMLButtonElement;
const collapseExample = document.querySelector("#collapseExample") as HTMLElement;
const orderComp = document.querySelector("#orderComp") as HTMLDivElement;
const errormsgOrder = document.querySelector("#error-container2") as HTMLDivElement;

const renderProducts = async () => {
  try {
    const products: Product[] = await getProducts();
    const cart: Product[] = getCart();

   products.map((product) => {
     const candyInCart = cart.find((candy) => candy.id === product.id);
      if (product.stock_quantity === candyInCart?.quantity) {
        product.stock_status = "outofstock";
        return product;
      }
    });
   
    const inStockCount = products.filter((product) => product.stock_status !== "outofstock").length;
    products.sort((a, b) => a.name.localeCompare(b.name));
    itemCounter.innerHTML = `
    <h1 class="candycounter text-center p-1 m-4 text-opacity-50">Det finns ${inStockCount} av ${products.length} godis sorter i lager!! Tänk på din vikt!!</h1>
    `;

    cards.innerHTML = products
      .map((product) => {
        const outOfStock = product.stock_status === "outofstock";
        const btnClass = outOfStock
        ? "btn btn-danger btn-lg buy-btn disabled"
        : "btn btn-danger btn-lg buy-btn";

        const btnText = outOfStock 
        ? "Slut" 
        : "Köp";

        const stockStatus = outOfStock 
        ? `<span class="displayOutofStock">${product.stock_status}</span>` 
        : `<span class="displayInStock">${product.stock_status}</span>`;

        return `
        <div class="card1 col-8 m-3 mt-3 p-3 border-opacity-50 bg-black text-white">
          <img src="https://www.bortakvall.se/${product.images.thumbnail}" class="card-img-top product-img border-opacity-50" alt="Bild på ${product.name}">
          <div class="card-body mt-3 candyName">
            <h5 class="text-center candy">${product.name}</h5>
          </div>
          <div class="text-center mt-4">
            <p class="price">Pris: ${product.price} kr/st</p>
            <p class="price">Status: ${stockStatus}</p>
          </div>
          <div class="card-body d-flex flex-row justify-content-evenly buttonsection">
            <button class="btn btn-primary btn-lg info-btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasWithBothOptions" aria-controls="offcanvasWithBothOptions" data-id-info="${product.id}">Info</button>
            <button class="${btnClass} ${outOfStock ? "disabled" : ""}" data-id="${product.id}">${btnText}</button>
          </div>
        </div>`;
      })
      .join("");

    const infoButtons = document.querySelectorAll(".info-btn");
    infoButtons.forEach((button) => {
      button.addEventListener("click", async (e) => {
        const productId = Number((e.target as HTMLButtonElement).getAttribute("data-id-info"));
        const products: Product = await getProductsId(productId);
        
        const outOfStock = products.stock_status === "outofstock";
        const stockQuantity = outOfStock 
        ? "" 
        : products.stock_quantity;
        
        const stockStatus = outOfStock 
        ? "outofstock" 
        : products.stock_status;

        productsInfo.innerHTML = "";
        productsInfo.innerHTML = `
          <div class="canvas">
            <h1 class="candyTitle text-center">${products.name}</h1>
            <div class="largeImgDiv">
              <img src="https://www.bortakvall.se/${products.images.thumbnail}" class="productLargeImg" alt="Bild på ${products.name}">
            </div>
            <div class="canvasProduktInfo">
              <p class="candyPrice">Pris: ${products.price}kr/st</p>
              <p class="candyPrice">Status: ${stockQuantity} ${stockStatus}</p>
            </div>
            <div class="text-center p-3 candyStatus">
              <p>${products.description}</p>
            </div>
          </div>`;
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
    errormsg.innerHTML = `<h1 class= "orderTitel2">Fel vid hämtning av produkter, ${error}</h1>`;
  }
};

renderProducts();

home.addEventListener("click", () => {
  itemCounter.classList.remove("hide");
  cards.classList.remove("hide");
  kundkorgEl.classList.remove("hide");
  kassaEl.classList.add("hide");
  orderComp.classList.add("hide");
})

kassaBtn.addEventListener("click", () => {
  kundkorgEl.classList.add("hide");
  kassaEl?.classList.remove("hide");
  cards.classList.add("hide");
  itemCounter.classList.add("hide");

  const totalsumman = document.querySelector("#kassaTotal") as HTMLDivElement;

  const renderkassa = () => {
    const cart: Product[] = getCart();
    korg.innerHTML = "";
    let totalSum = 0;

    if (cart.length === 0) {
      const totalsumman = document.querySelector("#totalasumman") as HTMLDivElement;
      total.classList.add("hide");
      totalsumman.innerHTML = "";
      korg.innerHTML = `<p>Din varukorg är tom</p>`;
      btnkassa.disabled = true;
    }

    cart.forEach((item) => {
      totalSum += item.price * item.quantity;
      korg.innerHTML += `
        <div class="kassaProdukt">
          <div class="kassaImgDiv">
            <img src="https://www.bortakvall.se/${item.images.thumbnail}" alt="${item.name}" class="produktKassaImg">
          </div>
          <div class="produktKassaInfo">
            <p class="produktKassaNamn">${item.name}</p>
          <div class="produktKassa">
            <p class="produktKassaAntal">${item.quantity}</p>
            <p class="produktKassaSumma">Pris: ${item.price * item.quantity} kr</p>
          </div>
          </div>
          <div class="d-flex flex-column justify-content-between">
            <button class="btn btn-sm float-end delete-btn" aria-label="Delete" data-id="${item.id}">🗑️</button>
          </div>
        </div>
      `;
    });

    totalsumman.innerHTML = `<h5 class="varukorgTotalaSumman">Totala summan: ${totalSum} kr</h5>`;

    if (korg) {
      korg.addEventListener("click", (e) => {
        if ((e.target as HTMLButtonElement).classList.contains("delete-btn")) {
          const productId = Number((e.target as HTMLButtonElement).getAttribute("data-id"));

          if (productId) {
            const cart: Product[] = getCart();
            const updatedCart = cart.filter((item) => item.id !== Number(productId));
            updateCart(updatedCart);
            renderkassa();
          }
        }
      });
    }
  };

  renderkassa();

  skickaOrder?.addEventListener("submit", (e: Event) => {
    e.preventDefault();

    const firstName = inputFirstNameEl?.value.trim();
    const lastName = inputLastNameEl?.value.trim();
    const adress = inputAdressEl?.value.trim();
    const postnr = inputPostnrEl?.value.trim();
    const ort = inputOrtEl?.value.trim();
    const epost = inputEpostEl?.value.trim();

    let felMsg: string[] = [];

    if (!firstName) {
      felMsg.push("Fyll i ditt Förnamn");
      return;
    }
    if (!lastName) {
      felMsg.push("Fyll i ditt Efternamn");
      return;
    }
    if (!adress) {
      felMsg.push("Fyll i din adress");
    }
    if (!postnr || postnr.length !== 5) {
      felMsg.push("Fyll i ditt postnummer (5 siffror behövs)");
    }
    if (!ort) {
      felMsg.push("Fyll i din ort");
    }
    if (!epost) {
      felMsg.push("Fyll i din email");
    }
    if (felMsg.length > 0) {
      errorMeddelandeEl!.innerHTML = '<div class="error">' + felMsg.map((msg) => `<p>${msg}</=>`).join("") + "</div>";
    } else {
      const cart: Product[] = getCart();
      const totalSum = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const orderData: orderData = {
        customer_first_name: firstName,
        customer_last_name: lastName,
        customer_address: adress,
        customer_city: ort,
        customer_postcode: postnr,
        customer_email: epost,
        order_items: cart.map((item) => ({
          product_id: item.id!,
          qty: item.quantity,
          item_price: item.price,
          item_total: item.price * item.quantity,
        })),
        order_total: totalSum,
      };

      fetch("https://www.bortakvall.se/api/v2/users/69/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      })
        .then((response) => response.json())
        .then((data) => {
          const orderNumber = data?.data?.id;
          kassaEl.classList.add("hide");
          orderComp.classList.remove("hide");
          orderComp.innerHTML = `
          <div class="orderDiv">
            <h1 class="orderTitel">🍫🍭 Order mottagen! Tack för din beställning. 🍬🍫</h1>
            <p class="orderInfo">Vi packar din beställning så fort som möjligt! Inom kort får du ett bekräftelse mejl på din order. Du får även ett mejl så fort vi skickat din order, då kan du snart njuta av ditt godis!</p>
            <h1 class="orderNumer">Ditt ordernummer är: ${orderNumber}! </h1>
          </div>
          `;
          localStorage.removeItem("cart");
          renderCart();
        })
        .catch((error) => {
          errormsgOrder.innerHTML = `<h1 class= "orderTitel2">Fel vid hämtning av produkter, ${error}</h1>`;
        });
      }
  });
});

const getCart = (): Product[] => {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

const updateCart = (cart: Product[]) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const addToCart = (productId: number) => {
  if (!productId) return;
  const cart = getCart();

  getProducts().then((products) => {
    const product = products.find((p) => p.id === productId);

    if (product) {
      const existingProduct = cart.find((item) => item.id === product.id);
      const btnDisabled = document.querySelector(`[data-id="${product.id}"]`) as HTMLButtonElement;

      if (existingProduct) {
        existingProduct.quantity += 1;

        if (existingProduct.quantity === product.stock_quantity) {
          btnDisabled.disabled = true;
          btnDisabled.classList.add("disabled");
          btnDisabled.innerText = "Slut";
        }

      } else {
        cart.push({ ...product, quantity: 1 });
        const existingCandy = cart.find((item) => item.id === product.id);
        
        if (existingCandy!.quantity === product.stock_quantity) {
          btnDisabled.disabled = true;
          btnDisabled.classList.add("disabled");
          btnDisabled.innerText = "Slut";
        }
      }
      updateCart(cart);
      renderCart();

      if (collapseBtn && collapseExample) {
        collapseExample.classList.add("show");
        collapseBtn.setAttribute("aria-expanded", "true");
        collapseBtn.classList.remove("collapsed");
      }
    }
  });
};

const renderCart = () => {
  const cart: Product[] = getCart();
  const korg = document.querySelector("#korg") as HTMLDivElement;
  const totalsumman = document.querySelector("#totalasumman") as HTMLDivElement;

  korg.innerHTML = "";
  let totalSum = 0;

  if (cart.length === 0) {
    const total = document.querySelector("#total") as HTMLDivElement;
    total.classList.add("hide");
    totalsumman.innerHTML = "";
    korg.innerHTML = `<p class="varukorgmeddelande">Din varukorg är tom</p>`;
    return;
  }
  cart.forEach((item) => {
    totalSum += item.price * item.quantity;
    korg.innerHTML += `
      <div class="kassaProdukt">
        <div class="kassaImgDiv">
          <img src="https://www.bortakvall.se/${item.images.thumbnail}" alt="${item.name}" class="produktKassaImg">
        </div>
        <div class="produktKassaInfo">
          <p class="produktKassaNamn">${item.name}</p>
          <div class="produktKassa">
            <p class="produktKassaAntal">${item.quantity}</p>
            <p class="produktKassaSumma">Pris: ${item.price * item.quantity} kr</p>
          </div>
        </div>
        <div class="produktKassaDelete">
          <button class="btn btn-sm float-end delete-btn" aria-label="Delete" data-id-delete="${item.id}">🗑️</button>
        </div>
      </div>
      `;
  });

  totalsumman.innerHTML = `<h5 class="varukorgTotalaSumman">Totala summan: ${totalSum} kr</h5>`;

  if (korg) {
    korg.addEventListener("click", (e) => {
      if ((e.target as HTMLButtonElement).classList.contains("delete-btn")) {
        const productId = Number((e.target as HTMLButtonElement).getAttribute("data-id-delete"));
        const btnDisabled = document.querySelector(`[data-id="${productId}"]`) as HTMLButtonElement;

        if (productId) {
          const cart: Product[] = getCart();
          const updatedCart = cart.filter((item) => item.id !== Number(productId));
          updateCart(updatedCart);
          renderCart();
          totalsumman.innerHTML = "";
          btnDisabled.classList.remove("disabled");
          btnDisabled.removeAttribute("disabled");
          btnDisabled.textContent = "Köp";
        }
      }
    });
  }
};

renderCart();

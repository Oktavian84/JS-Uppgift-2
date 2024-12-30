import "bootstrap/dist/css/bootstrap.css";
import "./style.css";
import { getProducts, getProductsId } from "./api.ts";
import { Product, orderData } from "./products.type.ts";

const itemCounter = document.querySelector(".counter-container") as HTMLDivElement;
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
const totalsumman = document.querySelector("#kassaTotal") as HTMLDivElement;
const total = document.querySelector("#total") as HTMLDivElement;
const btnkassa = document.querySelector("#orderBtn") as HTMLButtonElement;
const collapseBtn = document.querySelector("#collapseBtn") as HTMLButtonElement;
const collapseExample = document.querySelector("#collapseExample") as HTMLElement;
const orderComp = document.querySelector("#orderComp") as HTMLDivElement;

const renderProducts = async () => {
  try {
    const products: Product[] = await getProducts();
    const cart: Product[] = getCart();
    console.log(cart);

   products.map((product) => {
     const candyInCart = cart.find((candy) => candy.id === product.id);
      if (product.stock_quantity === candyInCart?.quantity) {
        product.stock_status = "outofstock";
        console.log("product found", product)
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

        const btnText = outOfStock ? "Slut" : "Köp";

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
        const productId = Number(
          (e.target as HTMLButtonElement).getAttribute("data-id-info")
        );
        const products: Product = await getProductsId(productId);
        const outOfStock = products.stock_status === "outofstock";
        const stockQuantity = outOfStock ? "" : products.stock_quantity;
        const stockStatus = outOfStock ? "outofstock" : products.stock_status;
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
        const productId = Number(
          (e.target as HTMLButtonElement).getAttribute("data-id")
        );
        addToCart(Number(productId));
      });
    });
  } catch (error) {
    console.error("Fel vid hämtning av produkter:", error);
  }
};

renderProducts();

kassaBtn.addEventListener("click", () => {
  kundkorgEl.classList.add("hide");
  kassaEl?.classList.remove("hide");
  cards.classList.add("hide");
  itemCounter.classList.add("hide");

  const renderkassa = () => {
    const cart: Product[] = getCart();
    korg.innerHTML = "";
    let totalSum = 0;

    if (cart.length === 0) {
      total.classList.add("hide");
      korg.innerHTML = `<p class="p-1">Din varukorg är tom.</p>`;
      btnkassa.disabled = true;
    }

    cart.forEach((item) => {
      totalSum += item.price * item.quantity;
      korg.innerHTML += `
        <div class="col-lg-3 col-12 p-4 border">
          <img src="https://www.bortakvall.se/${
            item.images.thumbnail
          }" alt="Product image" class="w-25 m-2 product-img">
          <div class="d-flex flex-column justify-content-between">
            <p>${item.name}</p>
            <p class="m-2 rounded-3 border border-black d-flex justify-content-center">${
              item.quantity
            }</p>
          </div>
          <div class="d-flex flex-column justify-content-between">
            <button class="btn btn-sm float-end delete-btn" aria-label="Delete" data-id="${
              item.id
            }">🗑️</button>
            <p class="p-2">Pris: ${item.price * item.quantity} kr</p>
          </div>
        </div>
        `;
    });

    totalsumman.innerHTML = `<h5 class="text-end">Totala summan: ${totalSum} kr</h5>`;

    if (korg) {
      korg.addEventListener("click", (e) => {
        if ((e.target as HTMLButtonElement).classList.contains("delete-btn")) {
          const productId = Number(
            (e.target as HTMLButtonElement).getAttribute("data-id")
          );

          if (productId) {
            const cart: Product[] = getCart();
            const updatedCart = cart.filter(
              (item) => item.id !== Number(productId)
            );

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
      felMsg.push("Fyll i ditt postnummer (max 5 tecken)");
    }
    if (!ort) {
      felMsg.push("Fyll i din ort");
    }
    if (!epost) {
      felMsg.push("Fyll i din email");
    }
    if (felMsg.length > 0) {
      errorMeddelandeEl!.innerHTML =
        '<ul class="list-unstyled">' +
        felMsg
          .map((msg) => `<li class="alert alert-danger">${msg}</li>`)
          .join("") +
        "</ul>";
    } else {
      const cart: Product[] = getCart();
      const totalSum = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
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
          console.log("Order skickad:", data);
          kassaEl.classList.add("hide");
          orderComp.classList.remove("hide");
          orderComp.innerHTML = `
            <h1 class="display-5 m-3" style="color: white;">🍬🍫🍭 Order mottagen! Tack för din beställning. 🍬🍫🍭</h1>
            <p class="lead col-lg-9 mx-auto" style="color: white;">Vi packar din beställning så fort som möjligt! Inom kort får du ett bekräftelse mejl på din order. Du får även ett mejl så fort vi skickat din order, då kan du snart njuta av ditt godis!</p>
            <h1 class="display-6" style="color: white;">Ditt ordernummer är: ${orderNumber}! </h1>
            `;
          localStorage.removeItem("cart");
          renderCart();
        })
        .catch((error) => {
          console.error("Fel vid beställning:", error);
          alert("Det uppstod ett fel vid beställningen. Försök igen.");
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
      const btnDisabled = document.querySelector(
        `[data-id="${product.id}"]`
      ) as HTMLButtonElement;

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

      // if (collapseBtn && collapseExample) {
      //   collapseExample.classList.add("show");
      //   collapseBtn.setAttribute("aria-expanded", "true");
      //   collapseBtn.classList.remove("collapsed");
      // }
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
    korg.innerHTML = `<p class="p-1">Din varukorg är tom.</p>`;
    return;
  }
  cart.forEach((item) => {
    totalSum += item.price * item.quantity;
    korg.innerHTML += `
      <div class="d-flex justify-content-between">
        <img src="https://www.bortakvall.se/${
          item.images.thumbnail
        }" alt="Product image" class="w-25 m-2 product-img">
        <div class="d-flex flex-column justify-content-between">
          <p>${item.name}</p>
          <p class="m-2 rounded-3 border border-black d-flex justify-content-center">${
            item.quantity
          }</p>
        </div>
        <div class="d-flex flex-column justify-content-between">
          <button class="btn btn-sm float-end delete-btn" aria-label="Delete" data-id-delete="${
            item.id
          }">🗑️</button>
          <p class="p-2">Pris: ${item.price * item.quantity} kr</p>
        </div>
      </div>
      <hr>
      `;
  });

  totalsumman.innerHTML = `<h5 class="text-end">Totala summan: ${totalSum} kr</h5>`;

  if (korg) {
    korg.addEventListener("click", (e) => {
      if ((e.target as HTMLButtonElement).classList.contains("delete-btn")) {
        const productId = Number(
          (e.target as HTMLButtonElement).getAttribute("data-id-delete")
        );
        const btnDisabled = document.querySelector(
          `[data-id="${productId}"]`
        ) as HTMLButtonElement;

        if (productId) {
          console.log(btnDisabled);
          const cart: Product[] = getCart();
          const updatedCart = cart.filter(
            (item) => item.id !== Number(productId)
          );
          updateCart(updatedCart);
          renderCart();
          totalsumman.innerHTML = "";
          btnDisabled.classList.remove("disabled");
          btnDisabled.removeAttribute("disabled");
          btnDisabled.textContent = "Köp";
          console.log(btnDisabled);
        }
      }
    });
  }
};

renderCart();

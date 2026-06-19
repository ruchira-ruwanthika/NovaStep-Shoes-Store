let cartCount = 0;

let currentProductName = "NovaStep AirFlex Sneakers";
let currentProductPrice = 89.99;
let currentProductType = "Men Shoes";

let selectedSize = "";
let selectedColor = "";

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

function viewProduct(name, price, type, image) {
  currentProductName = name;
  currentProductPrice = price;
  currentProductType = type;

  document.getElementById("productTitle").innerText = name;
  document.getElementById("productPrice").innerText = "$" + price.toFixed(2);
  document.getElementById("productType").innerText = type;
  document.getElementById("mainProductImage").src = image;

  document.querySelector(".description").innerText =
    name + " is a stylish, comfortable and high-quality product suitable for daily fashion and casual outfits.";

  selectedSize = "";
  selectedColor = "";

  document.querySelectorAll(".size-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  document.querySelectorAll(".color-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  document.getElementById("productQty").value = 1;
  document.getElementById("checkoutSize").value = "";
  document.getElementById("checkoutColor").value = "";
  document.getElementById("checkoutQty").value = 1;

  window.location.href = "#product";
}

function selectSize(button, size) {
  selectedSize = size;

  document.querySelectorAll(".size-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
  document.getElementById("checkoutSize").value = size;
}

function selectColor(button, color) {
  selectedColor = color;

  document.querySelectorAll(".color-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
  document.getElementById("checkoutColor").value = color;
}

function addToCart() {
  const qty = document.getElementById("productQty").value;

  if (selectedSize === "" || selectedColor === "") {
    alert("Please select size and color before adding to cart.");
    return;
  }

  document.getElementById("checkoutQty").value = qty;
  buyProductNow(currentProductName, currentProductPrice, currentProductType);
}

function buyProductNow(name, price, type) {
  const qtyInput = document.getElementById("productQty");
  const qty = qtyInput ? Number(qtyInput.value) : 1;
  const total = price * qty;

  cartCount += qty;
  document.getElementById("cartCount").innerText = cartCount;

  document.getElementById("cartMessage").innerText =
    name + " added successfully.";

  document.getElementById("cartItems").innerHTML += `
    <div style="margin-top:20px;padding:15px;background:#f4f6fb;border-radius:15px;">
      <h3>${name}</h3>
      <p>Category: ${type}</p>
      <p>Size: ${selectedSize || "Not selected"}</p>
      <p>Color: ${selectedColor || "Not selected"}</p>
      <p>Quantity: ${qty}</p>
      <p><b>Total: $${total.toFixed(2)}</b></p>
    </div>
  `;

  toggleCart();
}

function toggleCart() {
  document.getElementById("cartDrawer").classList.toggle("active");
}

function openCheckout() {
  document.getElementById("checkoutPopup").style.display = "flex";
}

function closeCheckout() {
  document.getElementById("checkoutPopup").style.display = "none";
}

function showPaymentForm() {
  const method = document.getElementById("paymentMethod").value;
  const cardPayment = document.getElementById("cardPayment");

  if (method === "card") {
    cardPayment.style.display = "block";
  } else {
    cardPayment.style.display = "none";
  }
}

function placeOrder() {
  const name = document.getElementById("customerName").value;
  const email = document.getElementById("customerEmail").value;
  const address = document.getElementById("deliveryAddress").value;
  const size = document.getElementById("checkoutSize").value;
  const color = document.getElementById("checkoutColor").value;
  const qty = document.getElementById("checkoutQty").value;
  const method = document.getElementById("paymentMethod").value;

  if (name === "" || email === "" || address === "" || size === "" || color === "" || qty === "" || method === "") {
    alert("Please fill all checkout details.");
    return;
  }

  if (method === "card") {
    const cardName = document.getElementById("cardName").value;
    const cardNumber = document.getElementById("cardNumber").value;
    const expiryDate = document.getElementById("expiryDate").value;
    const cvv = document.getElementById("cvv").value;
    const otpCode = document.getElementById("otpCode").value;

    if (cardName === "" || cardNumber === "" || expiryDate === "" || cvv === "" || otpCode === "") {
      alert("Please fill all card payment details.");
      return;
    }
  }

  alert(
    "Order Placed Successfully!\n\n" +
    "Product: " + currentProductName +
    "\nCategory: " + currentProductType +
    "\nSize: " + size +
    "\nColor: " + color +
    "\nQuantity: " + qty +
    "\nPayment Method: " + method +
    "\nTotal: $" + (currentProductPrice * qty).toFixed(2)
  );

  closeCheckout();
}

function toggleFAQ(title) {
  let paragraph = title.nextElementSibling;
  paragraph.style.display =
    paragraph.style.display === "block" ? "none" : "block";
}

function searchProducts() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".related-card");

  cards.forEach(card => {
    let productName = card.querySelector("h3").innerText.toLowerCase();

    if (productName.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
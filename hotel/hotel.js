const menuData = [
  {
    category: "Starters",
    icon: "🍲",
    items: [
      { name: "Chicken 65", price: 180 },
      { name: "Paneer Tikka", price: 160 },
      { name: "Chicken Lollipop", price: 220 },
      { name: "Veg Manchuria", price: 130 },
      { name: "Chilli Chicken", price: 200 },
      { name: "French Fries", price: 100 }
    ]
  },
  {
    category: "Rice Items",
    icon: "🍚",
    items: [
      { name: "Veg Fried Rice", price: 130 },
      { name: "Chicken Fried Rice", price: 180 },
      { name: "Egg Fried Rice", price: 150 },
      { name: "Jeera Rice", price: 140 },
      { name: "Curd Rice", price: 100 },
      { name: "Plain Rice", price: 70 }
    ]
  },
  {
    category: "Biriyani",
    icon: "🍗",
    items: [
      { name: "Veg Biriyani", price: 160 },
      { name: "Chicken Dum Biriyani", price: 220 },
      { name: "Chicken Fry Biriyani", price: 250 },
      { name: "Mutton Biriyani", price: 300 },
      { name: "Egg Biriyani", price: 170 },
      { name: "Special Biriyani", price: 280 }
    ]
  }
];

let cart = [];

// Render Menu Cards
function renderMenu() {
  const container = document.getElementById("menu-container");
  container.innerHTML = "";

  menuData.forEach((section, secIndex) => {
    const secDiv = document.createElement("div");
    secDiv.className = "category";

    const heading = document.createElement("h2");
    heading.innerHTML = `${section.icon} ${section.category}`;
    secDiv.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "menu-grid";

    section.items.forEach((item, itemIndex) => {
      const inputId = `qty-${secIndex}-${itemIndex}`;
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div>
          <h3>${item.name}</h3>
          <p class="price">Price: ₹${item.price}</p>
        </div>
        <div class="card-actions">
          <input type="number" id="${inputId}" class="qty-input" value="1" min="1" max="50" />
          <button class="add-btn" onclick="addToOrder('${item.name}', ${item.price}, '${inputId}')">
            Add to Order
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    secDiv.appendChild(grid);
    container.appendChild(secDiv);
  });
}

// Add item to order
function addToOrder(name, price, inputId) {
  const qtyInput = document.getElementById(inputId);
  const qty = parseInt(qtyInput.value, 10);

  if (isNaN(qty) || qty < 1) {
    alert("Please enter a valid quantity.");
    return;
  }

  const existingItem = cart.find((item) => item.name === name);
  if (existingItem) {
    existingItem.qty += qty;
  } else {
    cart.push({ name, price, qty });
  }

  qtyInput.value = 1;
  document.getElementById("order-success").style.display = "none";
  renderOrder();
}

// Remove item from order
function removeItem(index) {
  cart.splice(index, 1);
  renderOrder();
}

// Render Order Table & Total
function renderOrder() {
  const orderContent = document.getElementById("order-content");
  const totalSpan = document.getElementById("total-amount");

  if (cart.length === 0) {
    orderContent.innerHTML = `<p class="empty-msg">No items added yet. Please select items from the menu.</p>`;
    totalSpan.textContent = "0";
    return;
  }

  let total = 0;
  let html = `
    <table>
      <thead>
        <tr>
          <th>Item Name</th>
          <th>Price (₹)</th>
          <th>Qty</th>
          <th>Subtotal (₹)</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
  `;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    html += `
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>${item.qty}</td>
        <td>₹${subtotal}</td>
        <td><button class="remove-btn" onclick="removeItem(${index})">Remove</button></td>
      </tr>
    `;
  });

  html += `</tbody></table>`;
  orderContent.innerHTML = html;
  totalSpan.textContent = total;
}

// Clear Order
function clearOrder() {
  cart = [];
  document.getElementById("order-success").style.display = "none";
  renderOrder();
}

// Place Order
function placeOrder() {
  if (cart.length === 0) {
    alert("Please add at least one item before placing an order!");
    return;
  }

  const total = document.getElementById("total-amount").textContent;
  const successBox = document.getElementById("order-success");
  successBox.textContent = `Your order has been placed successfully! Total Bill: ₹${total}. Thank you!`;
  successBox.style.display = "block";

  cart = [];
  renderOrder();
}

renderMenu();
const token = getToken();

if (!token) {
  window.location.href = "login.html";
}

let products = [];

const tableBody = document.getElementById("productTable");
const searchInput = document.getElementById("search");
const logoutBtn = document.getElementById("logoutBtn");

const inputProductId = document.getElementById("product_id");
const inputProductName = document.getElementById("product_name");
const inputSku = document.getElementById("sku");
const inputBarcode = document.getElementById("barcode");
const inputQuantity = document.getElementById("quantity");
const inputMinStock = document.getElementById("minimum_stock");
const inputCostPrice = document.getElementById("cost_price");
const inputSellingPrice = document.getElementById("selling_price");
const inputDescription = document.getElementById("description");
const modalTitle = document.getElementById("modalTitle");

const productModal = new bootstrap.Modal(document.getElementById("productModal"));


async function loadProducts() {
  try {
    const response = await fetch(`${API_URL}/products`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) throw new Error("Failed to fetch products");

    const data = await response.json();
    products = data.data || data;
    renderProducts();
  } catch (error) {
    console.error("Error loading products:", error);
  }
}


function renderProducts() {
  if (!tableBody) return;

  tableBody.innerHTML = products.map(product => {
    const status = Number(product.quantity) <= Number(product.minimum_stock)
      ? '<span class="badge bg-danger">Low Stock</span>'
      : '<span class="badge bg-success">Available</span>';

    return `
      <tr>
        <td>${product.product_name}</td>
        <td>${product.sku}</td>
        <td>${product.quantity}</td>
        <td>${product.selling_price}</td>
        <td>${status}</td>
        <td>
          <button class="btn btn-warning btn-sm edit-btn">Edit</button>
          <button class="btn btn-danger btn-sm delete-btn">Delete</button>
        </td>
      </tr>
    `;
  }).join("");

  attachRowEventListeners();
}


function openAddModal() {
  modalTitle.innerHTML = "Add Product";
  
  document
    .querySelectorAll("#productModal input, #productModal textarea")
    .forEach(input => input.value = "");

  productModal.show();
}


function editProduct(product) {
  inputProductId.value = product.id;
  inputProductName.value = product.product_name;
  inputSku.value = product.sku;
  inputBarcode.value = product.barcode;
  inputQuantity.value = product.quantity;
  inputMinStock.value = product.minimum_stock;
  inputCostPrice.value = product.cost_price;
  inputSellingPrice.value = product.selling_price;
  inputDescription.value = product.description || "";

  modalTitle.innerHTML = "Edit Product";
  productModal.show();
}


async function saveProduct() {
  const id = inputProductId.value;
  const productData = {
    product_name: inputProductName.value,
    sku: inputSku.value,
    barcode: inputBarcode.value,
    quantity: inputQuantity.value,
    minimum_stock: inputMinStock.value,
    cost_price: inputCostPrice.value,
    selling_price: inputSellingPrice.value,
    description: inputDescription.value
  };

  const url = id ? `${API_URL}/products/${id}` : `${API_URL}/products`;
  const method = id ? "PUT" : "POST";

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(productData)
    });

    const data = await response.json();

    if (response.ok) {
      alert("Saved successfully");
      productModal.hide();
      loadProducts();
    } else {
      alert(data.message || "An error occurred while saving.");
    }
  } catch (error) {
    console.error("Error saving product:", error);
  }
}


async function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  try {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.ok) {
      loadProducts();
    } else {
      const data = await response.json();
      alert(data.message || "Failed to delete product.");
    }
  } catch (error) {
    console.error("Error deleting product:", error);
  }
}


function attachRowEventListeners() {
  const rows = tableBody.querySelectorAll("tr");
  
  rows.forEach((row, index) => {
    const product = products[index];
    
    row.querySelector(".edit-btn").addEventListener("click", () => editProduct(product));
    row.querySelector(".delete-btn").addEventListener("click", () => deleteProduct(product.id));
  });
}


searchInput.addEventListener("keyup", () => {
  const query = searchInput.value.toLowerCase();
  const rows = tableBody.querySelectorAll("tr");

  rows.forEach(row => {
    const isMatch = row.innerText.toLowerCase().includes(query);
    row.style.display = isMatch ? "" : "none";
  });
});


logoutBtn.addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});


loadProducts();
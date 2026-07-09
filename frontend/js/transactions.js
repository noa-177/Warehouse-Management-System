const token = getToken();

if (!token) {
  window.location.href = "login.html";
}

let transactions = [];
let products = [];

const tableBody = document.getElementById("transactionTable");
const productSelect = document.getElementById("product_id");
const transactionTypeSelect = document.getElementById("transaction_type");
const quantityInput = document.getElementById("quantity");
const logoutBtn = document.getElementById("logoutBtn");

const transactionModal = new bootstrap.Modal(document.getElementById("transactionModal"));


async function loadTransactions() {
  try {
    const response = await fetch(`${API_URL}/transactions`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) throw new Error("Failed to fetch transactions");

    const data = await response.json();
    transactions = data.data || data;
    renderTransactions();
  } catch (error) {
    console.error("Error loading transactions:", error);
  }
}


function renderTransactions() {
  if (!tableBody) return;

  tableBody.innerHTML = transactions.map(t => {
    const date = new Date(t.created_at).toLocaleString();
    
    return `
      <tr>
        <td>${t.product_name}</td>
        <td>${t.transaction_type}</td>
        <td>${t.quantity}</td>
        <td>${date}</td>
      </tr>
    `;
  }).join("");
}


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
    renderProductOptions();
  } catch (error) {
    console.error("Error loading products:", error);
  }
}


function renderProductOptions() {
  if (!productSelect) return;

  const defaultOption = '<option value="">Select a product...</option>';
  
  const options = products.map(product => `
    <option value="${product.id}">
      ${product.product_name}
    </option>
  `).join("");

  productSelect.innerHTML = defaultOption + options;
}


function openTransactionModal() {
  if (productSelect) productSelect.value = "";
  if (transactionTypeSelect) transactionTypeSelect.value = "IN";
  if (quantityInput) quantityInput.value = "";
  
  transactionModal.show();
}


async function saveTransaction() {
  const transactionData = {
    product_id: productSelect.value,
    transaction_type: transactionTypeSelect.value,
    quantity: quantityInput.value
  };

  try {
    const response = await fetch(`${API_URL}/transactions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(transactionData)
    });

    const data = await response.json();

    if (response.ok) {
      alert("Transaction completed");
      transactionModal.hide();
      loadTransactions();
    } else {
      alert(data.message || "An error occurred during the transaction.");
    }
  } catch (error) {
    console.error("Error saving transaction:", error);
  }
}


logoutBtn.addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});


loadProducts();
loadTransactions();
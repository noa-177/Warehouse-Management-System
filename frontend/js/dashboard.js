const token = getToken();

if (!token) {
  window.location.href = "login.html";
}

const productsCountEl = document.getElementById("productsCount");
const categoriesCountEl = document.getElementById("categoriesCount");
const suppliersCountEl = document.getElementById("suppliersCount");
const lowStockCountEl = document.getElementById("lowStockCount");
const tableBody = document.getElementById("recentTransactions");
const logoutBtn = document.getElementById("logoutBtn");


async function loadDashboard() {
  try {
    const response = await fetch(`${API_URL}/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      alert(data.message || "Failed to load dashboard data");
      return;
    }

    const stats = data.statistics || {};

    if (productsCountEl) productsCountEl.textContent = stats.totalProducts || 0;
    if (categoriesCountEl) categoriesCountEl.textContent = stats.totalCategories || 0;
    if (suppliersCountEl) suppliersCountEl.textContent = stats.totalSuppliers || 0;
    if (lowStockCountEl) lowStockCountEl.textContent = stats.lowStockProducts || 0;

    renderRecentTransactions(data.recentTransactions || []);
  } catch (error) {
    console.error("Dashboard error:", error);
  }
}


function renderRecentTransactions(transactions) {
  if (!tableBody) return;

  tableBody.innerHTML = transactions.map(transaction => {
    const date = new Date(transaction.created_at).toLocaleString();
    
    return `
      <tr>
        <td>${transaction.product_name}</td>
        <td>${transaction.transaction_type}</td>
        <td>${transaction.quantity}</td>
        <td>${date}</td>
      </tr>
    `;
  }).join("");
}


if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "login.html";
  });
}


loadDashboard();
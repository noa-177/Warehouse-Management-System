const token = getToken();

if (!token) {
  window.location.href = "login.html";
}

const productsCountEl = document.getElementById("productsCount");
const categoriesCountEl = document.getElementById("categoriesCount");
const suppliersCountEl = document.getElementById("suppliersCount");
const lowStockCountEl = document.getElementById("lowStockCount");
const tableBody = document.getElementById("recentTransactions");
const chartCanvas = document.getElementById("stockChart");
const logoutBtn = document.getElementById("logoutBtn");

let stockChartInstance = null;


async function loadDashboard() {
  try {
    const response = await fetch(`${API_URL}/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) throw new Error("Failed to fetch dashboard data");

    const data = await response.json();
    const stats = data.statistics;

    if (productsCountEl) productsCountEl.innerText = stats.totalProducts;
    if (categoriesCountEl) categoriesCountEl.innerText = stats.totalCategories;
    if (suppliersCountEl) suppliersCountEl.innerText = stats.totalSuppliers;
    if (lowStockCountEl) lowStockCountEl.innerText = stats.lowStockProducts;

    createChart(stats);
    renderRecentTransactions(data.recentTransactions || []);
  } catch (error) {
    console.error("Error loading dashboard:", error);
  }
}


function createChart(stats) {
  const chartCanvas = document.getElementById("stockChart");
  if (!chartCanvas) return;

  const totalStock = stats.totalStock || stats.total_stock || 0;
  const lowStock = stats.lowStockProducts || stats.low_stock || 0;

  if (window.stockChartInstance) {
    window.stockChartInstance.destroy();
  }

  window.stockChartInstance = new Chart(chartCanvas, {
    type: "doughnut",
    data: {
      labels: ["Available Stock", "Low Stock"],
      datasets: [{
        data: [totalStock, lowStock],
        backgroundColor: ["#198754", "#dc3545"]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}


function renderRecentTransactions(transactions) {
  if (!tableBody) return;

  tableBody.innerHTML = transactions.map(t => `
    <tr>
      <td>${t.product_name}</td>
      <td>${t.transaction_type}</td>
      <td>${t.quantity}</td>
    </tr>
  `).join("");
}


logoutBtn.addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});


loadDashboard();
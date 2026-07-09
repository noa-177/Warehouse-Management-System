const token = getToken();

if (!token) {
    window.location = "login.html";
}

async function loadDashboard() {

    const response = await fetch(`${API_URL}/dashboard`, {

        headers: {
            Authorization: `Bearer ${token}`
        }

    });

    const data = await response.json();

    if (!response.ok) {

        alert(data.message);

        return;

    }

    document.getElementById("productsCount").textContent =
        data.statistics.totalProducts;

    document.getElementById("categoriesCount").textContent =
        data.statistics.totalCategories;

    document.getElementById("suppliersCount").textContent =
        data.statistics.totalSuppliers;

    document.getElementById("warehousesCount").textContent =
        data.statistics.totalWarehouses;

    const tbody = document.getElementById("recentTransactions");

    tbody.innerHTML = "";

    data.recentTransactions.forEach(transaction => {

        tbody.innerHTML += `
            <tr>
                <td>${transaction.product_name}</td>
                <td>${transaction.transaction_type}</td>
                <td>${transaction.quantity}</td>
                <td>${new Date(transaction.created_at).toLocaleString()}</td>
            </tr>
        `;

    });

}

loadDashboard();

document.getElementById("logoutBtn").addEventListener("click", () => {

    localStorage.clear();

    window.location = "login.html";

});
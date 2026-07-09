const token = getToken();

if (!token) {
    window.location.href = "login.html";
}

let warehouseModal;
let editingWarehouseId = null;

document.addEventListener("DOMContentLoaded", () => {

    warehouseModal = new bootstrap.Modal(
        document.getElementById("warehouseModal")
    );

    loadWarehouses();

    document.getElementById("search").addEventListener("keyup", filterWarehouses);

    document.getElementById("logoutBtn").addEventListener("click", () => {

        localStorage.clear();

        window.location.href = "login.html";

    });

});



async function loadWarehouses() {

    try {

        const response = await fetch(`${API_URL}/warehouses`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const result = await response.json();

        if (!response.ok) {

            alert(result.message);

            return;

        }

        renderTable(result.data);

    }

    catch (error) {

        console.error(error);

        alert("Failed to load warehouses.");

    }

}



function renderTable(warehouses) {

    const tbody = document.getElementById("warehouseTable");

    tbody.innerHTML = "";

    warehouses.forEach(warehouse => {

        tbody.innerHTML += `

        <tr>

            <td>${warehouse.warehouse_name}</td>

            <td>${warehouse.location ?? ""}</td>

            <td>${warehouse.manager_name ?? ""}</td>

            <td>${warehouse.capacity ?? ""}</td>

            <td>

                <button
                    class="btn btn-warning btn-sm me-2"
                    onclick="editWarehouse(${warehouse.id})">

                    <i class="bi bi-pencil"></i>

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteWarehouse(${warehouse.id})">

                    <i class="bi bi-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}



function filterWarehouses() {

    const keyword = document
        .getElementById("search")
        .value
        .toLowerCase();

    const rows = document.querySelectorAll("#warehouseTable tr");

    rows.forEach(row => {

        row.style.display =
            row.innerText.toLowerCase().includes(keyword)
            ? ""
            : "none";

    });

}



function openWarehouseModal() {

    editingWarehouseId = null;

    document.getElementById("modalTitle").textContent =
        "Add Warehouse";

    document.getElementById("warehouse_id").value = "";

    document.getElementById("warehouse_name").value = "";

    document.getElementById("location").value = "";

    document.getElementById("manager_name").value = "";

    document.getElementById("capacity").value = "";

    warehouseModal.show();

}

async function saveWarehouse() {

    try {

        const warehouse = {

            warehouse_name: document.getElementById("warehouse_name").value.trim(),

            location: document.getElementById("location").value.trim(),

            manager_name: document.getElementById("manager_name").value.trim(),

            capacity: parseInt(document.getElementById("capacity").value) || 0

        };


        if (!warehouse.warehouse_name) {

            alert("Warehouse name is required.");

            return;

        }


        let url = `${API_URL}/warehouses`;

        let method = "POST";


        if (editingWarehouseId) {

            url = `${API_URL}/warehouses/${editingWarehouseId}`;

            method = "PUT";

        }


        const response = await fetch(url, {

            method,

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify(warehouse)

        });


        const result = await response.json();


        if (!response.ok) {

            alert(result.message);

            return;

        }


        warehouseModal.hide();

        editingWarehouseId = null;

        loadWarehouses();

    }

    catch (error) {

        console.error(error);

        alert("Failed to save warehouse.");

    }

}





async function editWarehouse(id) {

    try {

        const response = await fetch(

            `${API_URL}/warehouses/${id}`,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );


        const result = await response.json();


        if (!response.ok) {

            alert(result.message);

            return;

        }


        const warehouse = result.data;

        editingWarehouseId = warehouse.id;

        document.getElementById("modalTitle").textContent = "Edit Warehouse";

        document.getElementById("warehouse_id").value = warehouse.id;

        document.getElementById("warehouse_name").value = warehouse.warehouse_name || "";

        document.getElementById("location").value = warehouse.location || "";

        document.getElementById("manager_name").value = warehouse.manager_name || "";

        document.getElementById("capacity").value = warehouse.capacity || "";

        warehouseModal.show();

    }

    catch (error) {

        console.error(error);

        alert("Failed to load warehouse.");

    }

}





async function deleteWarehouse(id) {

    if (!confirm("Delete this warehouse?")) {

        return;

    }


    try {

        const response = await fetch(

            `${API_URL}/warehouses/${id}`,

            {

                method: "DELETE",

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );


        const result = await response.json();


        if (!response.ok) {

            alert(result.message);

            return;

        }


        loadWarehouses();

    }

    catch (error) {

        console.error(error);

        alert("Failed to delete warehouse.");

    }

}
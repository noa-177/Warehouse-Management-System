const token = getToken();

if (!token) {
  window.location.href = "login.html";
}

let suppliers = [];

const tableBody = document.getElementById("supplierTable");
const searchInput = document.getElementById("search");
const logoutBtn = document.getElementById("logoutBtn");

const inputSupplierId = document.getElementById("supplier_id");
const inputCompanyName = document.getElementById("company_name");
const inputEmail = document.getElementById("email");
const inputPhone = document.getElementById("phone");
const inputAddress = document.getElementById("address");
const modalTitle = document.getElementById("modalTitle");

const supplierModal = new bootstrap.Modal(document.getElementById("supplierModal"));


async function loadSuppliers() {
  try {
    const response = await fetch(`${API_URL}/suppliers`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) throw new Error("Failed to fetch suppliers");

    const data = await response.json();
    suppliers = data.data || data;
    renderSuppliers();
  } catch (error) {
    console.error("Error loading suppliers:", error);
  }
}


function renderSuppliers() {
  if (!tableBody) return;

  tableBody.innerHTML = suppliers.map(supplier => {
    const email = supplier.email || "";
    const phone = supplier.phone || "";
    const address = supplier.address || "";
    
    return `
      <tr>
        <td>${supplier.company_name}</td>
        <td>${email}</td>
        <td>${phone}</td>
        <td>${address}</td>
        <td>
          <button class="btn btn-warning btn-sm edit-btn">Edit</button>
          <button class="btn btn-danger btn-sm delete-btn">Delete</button>
        </td>
      </tr>
    `;
  }).join("");

  attachRowEventListeners();
}


function openSupplierModal() {
  inputSupplierId.value = "";
  inputCompanyName.value = "";
  inputEmail.value = "";
  inputPhone.value = "";
  inputAddress.value = "";
  
  modalTitle.innerText = "Add Supplier";
  supplierModal.show();
}


function editSupplier(supplier) {
  inputSupplierId.value = supplier.id;
  inputCompanyName.value = supplier.company_name;
  inputEmail.value = supplier.email || "";
  inputPhone.value = supplier.phone || "";
  inputAddress.value = supplier.address || "";

  modalTitle.innerText = "Edit Supplier";
  supplierModal.show();
}


async function saveSupplier() {
  const id = inputSupplierId.value;
  const supplierData = {
    company_name: inputCompanyName.value,
    email: inputEmail.value,
    phone: inputPhone.value,
    address: inputAddress.value
  };

  const url = id ? `${API_URL}/suppliers/${id}` : `${API_URL}/suppliers`;
  const method = id ? "PUT" : "POST";

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(supplierData)
    });

    const data = await response.json();

    if (response.ok) {
      alert("Saved successfully");
      supplierModal.hide();
      loadSuppliers();
    } else {
      alert(data.message || "An error occurred while saving.");
    }
  } catch (error) {
    console.error("Error saving supplier:", error);
  }
}


async function deleteSupplier(id) {
  if (!confirm("Delete supplier?")) return;

  try {
    const response = await fetch(`${API_URL}/suppliers/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.ok) {
      loadSuppliers();
    } else {
      const data = await response.json();
      alert(data.message || "Failed to delete supplier.");
    }
  } catch (error) {
    console.error("Error deleting supplier:", error);
  }
}


function attachRowEventListeners() {
  const rows = tableBody.querySelectorAll("tr");
  
  rows.forEach((row, index) => {
    const supplier = suppliers[index];
    
    row.querySelector(".edit-btn").addEventListener("click", () => editSupplier(supplier));
    row.querySelector(".delete-btn").addEventListener("click", () => deleteSupplier(supplier.id));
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


loadSuppliers();
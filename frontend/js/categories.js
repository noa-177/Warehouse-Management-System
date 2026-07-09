const token = getToken();

if (!token) {
  window.location.href = "login.html";
}

let categories = [];

const tableBody = document.getElementById("categoryTable");
const searchInput = document.getElementById("search");
const logoutBtn = document.getElementById("logoutBtn");

const inputCategoryId = document.getElementById("category_id");
const inputCategoryName = document.getElementById("category_name");
const inputDescription = document.getElementById("description");
const modalTitle = document.getElementById("modalTitle");

const categoryModal = new bootstrap.Modal(document.getElementById("categoryModal"));


async function loadCategories() {
  try {
    const response = await fetch(`${API_URL}/categories`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) throw new Error("Failed to fetch categories");

    const data = await response.json();
    categories = data.data || data;
    renderCategories();
  } catch (error) {
    console.error("Error loading categories:", error);
  }
}


async function saveCategory() {
  const id = inputCategoryId.value;
  const categoryData = {
    name: inputCategoryName.value,
    description: inputDescription.value
  };

  const url = id ? `${API_URL}/categories/${id}` : `${API_URL}/categories`;
  const method = id ? "PUT" : "POST";

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(categoryData)
    });

    const data = await response.json();

    if (response.ok) {
      alert("Category saved successfully!");
      categoryModal.hide();
      loadCategories();
    } else {
      alert(data.message || "An error occurred while saving.");
    }
  } catch (error) {
    console.error("Error saving category:", error);
  }
}


async function deleteCategory(id) {
  if (!confirm("Are you sure you want to delete this category?")) return;

  try {
    const response = await fetch(`${API_URL}/categories/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.ok) {
      loadCategories();
    } else {
      const data = await response.json();
      alert(data.message || "Failed to delete category.");
    }
  } catch (error) {
    console.error("Error deleting category:", error);
  }
}


function renderCategories() {
  if (!tableBody) return;

  tableBody.innerHTML = categories.map(category => {
    const name = category.category_name || category.name;
    const desc = category.description || "";
    
    return `
      <tr>
        <td>${name}</td>
        <td>${desc}</td>
        <td>
          <button class="btn btn-warning btn-sm edit-btn">Edit</button>
          <button class="btn btn-danger btn-sm delete-btn">Delete</button>
        </td>
      </tr>
    `;
  }).join("");

  attachRowEventListeners();
}


function openCategoryModal() {
  inputCategoryId.value = "";
  inputCategoryName.value = "";
  inputDescription.value = "";
  modalTitle.innerHTML = "Add Category";
  
  categoryModal.show();
}


function editCategory(category) {
  inputCategoryId.value = category.id;
  inputCategoryName.value = category.category_name || category.name;
  inputDescription.value = category.description || "";
  modalTitle.innerHTML = "Edit Category";

  categoryModal.show();
}


function attachRowEventListeners() {
  const rows = tableBody.querySelectorAll("tr");
  
  rows.forEach((row, index) => {
    const category = categories[index];
    
    row.querySelector(".edit-btn").addEventListener("click", () => editCategory(category));
    row.querySelector(".delete-btn").addEventListener("click", () => deleteCategory(category.id));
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


loadCategories();
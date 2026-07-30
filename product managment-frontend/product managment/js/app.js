// ============================================
// API CONFIGURATION
// ============================================
const API_BASE_URL = 'http://localhost:8082/api';

// ============================================
// LOAD PRODUCTS
// ============================================
async function loadProducts() {
    const tableBody = document.getElementById('productTableBody');
    const loading = document.getElementById('loadingMessage');
    const empty = document.getElementById('emptyMessage');

    if (!tableBody) return;

    try {
        loading.style.display = 'block';
        empty.style.display = 'none';

        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) throw new Error('Failed to fetch products');

        const products = await response.json();

        loading.style.display = 'none';

        if (products.length === 0) {
            empty.style.display = 'block';
            tableBody.innerHTML = '';
            return;
        }

        // ✅ FIXED: Proper buttons with onclick handlers
        tableBody.innerHTML = products.map(p => `
            <tr>
                <td><strong>${p.id}</strong></td>
                <td>${p.name}</td>
                <td><span class="category-badge">${p.category ? p.category.name : 'N/A'}</span></td>
                <td>₹${parseFloat(p.price).toFixed(2)}</td>
                <td>${p.stock}</td>
                <td>
                    <button class="action-btn view" onclick="viewProduct(${p.id})">👁️ View</button>
                    <button class="action-btn edit" onclick="editProduct(${p.id})">✏️ Edit</button>
                    <button class="action-btn delete" onclick="deleteProductById(${p.id})">🗑️ Delete</button>
                </td>
            </tr>
        `).join('');

    } catch (error) {
        loading.style.display = 'none';
        empty.style.display = 'block';
        empty.innerHTML = `❌ Error: ${error.message}`;
        showAlert('Error: ' + error.message, 'error');
    }
}

// ============================================
// SEARCH PRODUCTS
// ============================================
function searchProducts() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toLowerCase().trim();
    const rows = document.querySelectorAll('#productTableBody tr');

    rows.forEach(row => {
        const name = row.querySelector('td:nth-child(2)')?.textContent?.toLowerCase() || '';
        const category = row.querySelector('td:nth-child(3)')?.textContent?.toLowerCase() || '';
        row.style.display = (name.includes(filter) || category.includes(filter)) ? '' : 'none';
    });
}

// ============================================
// VIEW PRODUCT DETAIL
// ============================================
function viewProduct(id) {
    window.location.href = `pages/product-detail.html?id=${id}`;
}

// ============================================
// LOAD PRODUCT DETAIL
// ============================================
async function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) {
        document.getElementById('loadingDetail').style.display = 'none';
        document.getElementById('errorDetail').style.display = 'block';
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Product not found');

        const p = await response.json();

        document.getElementById('loadingDetail').style.display = 'none';
        document.getElementById('productDetail').style.display = 'block';

        document.getElementById('detailId').textContent = p.id;
        document.getElementById('detailName').textContent = p.name;
        document.getElementById('detailCategory').textContent = p.category ? p.category.name : 'N/A';
        document.getElementById('detailPrice').textContent = `₹${parseFloat(p.price).toFixed(2)}`;
        document.getElementById('detailStock').textContent = p.stock;
        document.getElementById('detailDescription').textContent = p.description || 'No description provided';
        document.getElementById('detailCreatedAt').textContent = p.createdAt ? new Date(p.createdAt).toLocaleString() : 'N/A';
        document.getElementById('detailUpdatedAt').textContent = p.updatedAt ? new Date(p.updatedAt).toLocaleString() : 'N/A';

        window.currentProductId = p.id;

    } catch (error) {
        document.getElementById('loadingDetail').style.display = 'none';
        document.getElementById('errorDetail').style.display = 'block';
        showAlert('Error: ' + error.message, 'error');
    }
}

// ============================================
// EDIT PRODUCT - FIXED
// ============================================
function editProduct(id) {
    console.log('Editing product with ID:', id);
    if (id) {
        window.location.href = `pages/add-product.html?id=${id}`;
    } else if (window.currentProductId) {
        window.location.href = `pages/add-product.html?id=${window.currentProductId}`;
    } else {
        showAlert('Error: No product ID found', 'error');
    }
}

// ============================================
// DELETE PRODUCT - FIXED
// ============================================
async function deleteProductById(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Failed to delete');

        showAlert('✅ Product deleted successfully!', 'success');

        if (window.location.pathname.includes('product-detail.html')) {
            setTimeout(() => window.location.href = '../index.html', 1500);
        } else {
            loadProducts();
        }

    } catch (error) {
        showAlert('Error: ' + error.message, 'error');
    }
}

function deleteProduct() {
    deleteProductById(window.currentProductId);
}

// ============================================
// LOAD CATEGORIES FOR FORM
// ============================================
async function loadCategories() {
    const select = document.getElementById('productCategory');
    if (!select) return;

    try {
        const response = await fetch(`${API_BASE_URL}/categories`);
        if (!response.ok) throw new Error('Failed to fetch categories');

        const categories = await response.json();

        select.innerHTML = '<option value="">Select category</option>';
        categories.forEach(cat => {
            select.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
        });

        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('id');
        if (id) {
            await loadProductForEdit(id);
        }

    } catch (error) {
        showAlert('Error loading categories: ' + error.message, 'error');
    }
}

// ============================================
// LOAD PRODUCT FOR EDIT - FIXED
// ============================================
async function loadProductForEdit(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Failed to fetch product');

        const p = await response.json();

        document.getElementById('formTitle').textContent = '✏️ Edit Product';
        document.getElementById('submitBtn').textContent = '💾 Update Product';

        document.getElementById('productName').value = p.name;
        document.getElementById('productCategory').value = p.category ? p.category.id : '';
        document.getElementById('productPrice').value = p.price;
        document.getElementById('productStock').value = p.stock;
        document.getElementById('productDescription').value = p.description || '';

        window.editProductId = id;

    } catch (error) {
        showAlert('Error loading product for edit: ' + error.message, 'error');
    }
}

// ============================================
// SAVE PRODUCT (CREATE OR UPDATE)
// ============================================
async function saveProduct(event) {
    event.preventDefault();

    const name = document.getElementById('productName').value.trim();
    const categoryId = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const description = document.getElementById('productDescription').value.trim();

    // Validation
    if (!name) { showAlert('Product name is required', 'error'); return; }
    if (!categoryId) { showAlert('Please select a category', 'error'); return; }
    if (isNaN(price) || price <= 0) { showAlert('Please enter a valid price', 'error'); return; }
    if (isNaN(stock) || stock < 0) { showAlert('Please enter valid stock', 'error'); return; }

    const productData = { name, categoryId: parseInt(categoryId), price, stock, description };

    try {
        const isEdit = window.editProductId !== undefined;
        const url = isEdit ? `${API_BASE_URL}/products/${window.editProductId}` : `${API_BASE_URL}/products`;
        const method = isEdit ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to save');
        }

        const savedProduct = await response.json();
        showAlert(isEdit ? '✅ Product updated!' : '✅ Product created!', 'success');

        document.getElementById('submitBtn').disabled = true;
        document.getElementById('submitBtn').textContent = '⏳ Saving...';

        setTimeout(() => {
            window.location.href = '../index.html';
        }, 1500);

    } catch (error) {
        showAlert('Error: ' + error.message, 'error');
        document.getElementById('submitBtn').disabled = false;
        document.getElementById('submitBtn').textContent = window.editProductId ? '💾 Update Product' : '💾 Save Product';
    }
}

// ============================================
// SHOW ALERT
// ============================================
function showAlert(message, type = 'info') {
    const existing = document.querySelector('.alert');
    if (existing) existing.remove();

    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    document.body.appendChild(alert);

    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.opacity = '0';
            alert.style.transition = 'opacity 0.3s';
            setTimeout(() => alert.remove(), 300);
        }
    }, 4000);

    alert.onclick = () => alert.remove();
}

// ============================================
// INITIALIZE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('productTableBody')) {
        loadProducts();
    }
    if (document.getElementById('productDetail')) {
        loadProductDetail();
    }
    if (document.getElementById('productForm')) {
        loadCategories();
    }
});
import { ApiService } from '../../js/utils/api.js';
import { StorageManager } from '../../js/utils/storage.js';
class ProductsPage {
    constructor() {
        this.products = [];
        this.filteredProducts = [];
        this.currentCategory = null;
        this.currentPage = 1;
        this.itemsPerPage = 12;
        this.init();
    }
    async init() {
        this.setupEventListeners();
        await this.loadData();
        this.updateCartBadge();
    }
    setupEventListeners() {
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');
        const sortBy = document.getElementById('sortBy');
        const priceRange = document.getElementById('priceRange');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.handleSearch());
        }
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleSearch();
                }
            });
        }
        if (sortBy) {
            sortBy.addEventListener('change', (e) => {
                this.handleSort(e.target.value);
            });
        }
        if (priceRange) {
            priceRange.addEventListener('change', (e) => {
                const value = e.target.value;
                document.getElementById('priceValue').textContent = value;
                this.applyFilters();
            });
        }
        const cartBtn = document.getElementById('cartBtn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => {
                window.location.href = '../cart/cart.html';
            });
        }
        const profileBtn = document.getElementById('profileBtn');
        if (profileBtn) {
            profileBtn.addEventListener('click', () => {
                window.location.href = '../profile/profile.html';
            });
        }
    }
    async loadData() {
        const params = new URLSearchParams(window.location.search);
        const category = params.get('category');
        if (category) {
            this.currentCategory = category;
            this.products = await ApiService.getProducts(category);
            const pageTitle = document.getElementById('pageTitle');
            if (pageTitle) {
                pageTitle.textContent = this.capitalizeCategory(category);
            }
        }
        else {
            this.products = await ApiService.getProducts();
        }
        await this.loadCategories();
        this.filteredProducts = [...this.products];
        this.renderProducts();
    }
    async loadCategories() {
        try {
            const categories = await ApiService.getCategories();
            const categoryFilters = document.getElementById('categoryFilters');
            if (categoryFilters) {
                categoryFilters.innerHTML = categories.map(cat => `
          <label>
            <input type="checkbox" value="${cat}" onchange="productsPage.applyFilters()">
            ${this.capitalizeCategory(cat)}
          </label>
        `).join('');
            }
        }
        catch (error) {
            console.error('Error loading categories:', error);
        }
    }
    applyFilters() {
        const categoryCheckboxes = document.querySelectorAll('.category-filters input:checked');
        const selectedCategories = Array.from(categoryCheckboxes).map((cb) => cb.value);
        const priceRange = document.getElementById('priceRange').value;
        const maxPrice = parseInt(priceRange);
        this.filteredProducts = this.products.filter(product => {
            const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
            const priceMatch = product.price <= maxPrice;
            return categoryMatch && priceMatch;
        });
        this.renderProducts();
    }
    handleSort(sortType) {
        switch (sortType) {
            case 'price-low':
                this.filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                this.filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                // Keep original order or reverse
                this.filteredProducts.reverse();
                break;
            default:
                // Keep original order for relevance
                this.filteredProducts = [...this.products];
        }
        this.renderProducts();
    }
    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        const noProducts = document.getElementById('noProducts');
        if (this.filteredProducts.length === 0) {
            if (productsGrid)
                productsGrid.innerHTML = '';
            if (noProducts)
                noProducts.style.display = 'block';
        }
        else {
            if (noProducts)
                noProducts.style.display = 'none';
            if (productsGrid) {
                productsGrid.innerHTML = this.filteredProducts
                    .map((product) => `
          <div class="product-card">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
              <h3 class="product-name">${product.name}</h3>
              <span class="product-category">${this.capitalizeCategory(product.category)}</span>
              <div class="product-rating">
                <span class="rating-stars">⭐</span>
                <span>${product.rating} (${product.reviews})</span>
              </div>
              <div class="product-price">
                <span class="price-current">₹${product.price}</span>
                ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice}</span>` : ''}
              </div>
              <div class="product-actions">
                <button class="btn-add-cart" onclick="productsPage.addToCart('${product.id}')">Add to Cart</button>
                <button class="btn-quick-view" onclick="productsPage.viewProduct('${product.id}')">View</button>
              </div>
            </div>
          </div>
        `)
                    .join('');
            }
        }
    }
    addToCart(productId) {
        const product = this.filteredProducts.find((p) => p.id === productId);
        if (product) {
            StorageManager.addToCart({ ...product, quantity: 1 });
            this.updateCartBadge();
            alert(`${product.name} added to cart!`);
        }
    }
    viewProduct(productId) {
        window.location.href = `../product-detail/product-detail.html?id=${productId}`;
    }
    async handleSearch() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput && searchInput.value.trim()) {
            const query = searchInput.value.trim();
            const results = await ApiService.searchProducts(query);
            this.filteredProducts = results;
            this.renderProducts();
            const pageTitle = document.getElementById('pageTitle');
            if (pageTitle) {
                pageTitle.textContent = `Search Results for "${query}"`;
            }
        }
    }
    updateCartBadge() {
        const cart = StorageManager.getCart();
        const badge = document.getElementById('cartBadge');
        if (badge && cart.length > 0) {
            badge.textContent = cart.length.toString();
            badge.style.display = 'flex';
        }
        else if (badge) {
            badge.style.display = 'none';
        }
    }
    capitalizeCategory(category) {
        return category.charAt(0).toUpperCase() + category.slice(1);
    }
}
let productsPage;
document.addEventListener('DOMContentLoaded', () => {
    productsPage = new ProductsPage();
});
//# sourceMappingURL=products.js.map
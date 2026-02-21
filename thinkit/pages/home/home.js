import { ApiService } from '../../js/utils/api.js';
import { StorageManager } from '../../js/utils/storage.js';
class HomePage {
    constructor() {
        this.products = [];
        this.init();
    }
    async init() {
        this.setupEventListeners();
        await this.loadCategories();
        await this.loadProducts();
        this.updateCartBadge();
    }
    setupEventListeners() {
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');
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
        const cartBtn = document.getElementById('cartBtn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => {
                window.location.href = 'pages/cart/cart.html';
            });
        }
        const profileBtn = document.getElementById('profileBtn');
        if (profileBtn) {
            profileBtn.addEventListener('click', () => {
                window.location.href = 'pages/profile/profile.html';
            });
        }
    }
    async loadCategories() {
        try {
            const categories = await ApiService.getCategories();
            const categoryGrid = document.getElementById('categoryGrid');
            if (categoryGrid) {
                categoryGrid.innerHTML = categories.map(category => `
          <div class="category-card" onclick="window.location.href='pages/products/products.html?category=${category}'">
            <div class="category-icon">${this.getCategoryEmoji(category)}</div>
            <h3>${this.capitalizeCategory(category)}</h3>
          </div>
        `).join('');
            }
        }
        catch (error) {
            console.error('Error loading categories:', error);
        }
    }
    async loadProducts() {
        try {
            this.products = await ApiService.getProducts();
            this.renderProducts(this.products.slice(0, 8));
        }
        catch (error) {
            console.error('Error loading products:', error);
        }
    }
    renderProducts(products) {
        const productsGrid = document.getElementById('productsGrid');
        if (productsGrid) {
            productsGrid.innerHTML = products.map(product => `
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
              <button class="btn-add-cart" onclick="homePage.addToCart('${product.id}')">Add to Cart</button>
              <button class="btn-quick-view" onclick="homePage.viewProduct('${product.id}')">View</button>
            </div>
          </div>
        </div>
      `).join('');
        }
    }
    async addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            StorageManager.addToCart({ ...product, quantity: 1 });
            this.updateCartBadge();
            // Show feedback
            alert(`${product.name} added to cart!`);
        }
    }
    viewProduct(productId) {
        window.location.href = `pages/product-detail/product-detail.html?id=${productId}`;
    }
    async handleSearch() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput && searchInput.value.trim()) {
            const query = searchInput.value.trim();
            const results = await ApiService.searchProducts(query);
            this.renderProducts(results);
            // Update section title
            const featuredTitle = document.querySelector('.featured-products h2');
            if (featuredTitle) {
                featuredTitle.textContent = `Search Results for "${query}"`;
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
    getCategoryEmoji(category) {
        const emojis = {
            'vegetables': '🥬',
            'dairy': '🥛',
            'bakery': '🍞',
            'fruits': '🍎',
            'beverages': '🧃',
            'snacks': '🍪',
            'frozen': '❄️',
            'pantry': '🥫'
        };
        return emojis[category] || '🛒';
    }
    capitalizeCategory(category) {
        return category.charAt(0).toUpperCase() + category.slice(1);
    }
}
let homePage;
document.addEventListener('DOMContentLoaded', () => {
    homePage = new HomePage();
});
//# sourceMappingURL=home.js.map
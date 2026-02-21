import { ApiService, Product } from '../../js/utils/api.js';
import { StorageManager } from '../../js/utils/storage.js';

class ProductDetailPage {
    product: Product | null = null;
    quantity: number = 1;
    allProducts: Product[] = [];

    constructor() {
        this.init();
    }

    async init(): Promise<void> {
        await this.loadProduct();
        this.setupEventListeners();
        await this.loadRelatedProducts();
        this.updateCartBadge();
    }

    async loadProduct(): Promise<void> {
        const params = new URLSearchParams(window.location.search);
        const productId = params.get('id');

        if (productId) {
            this.product = await ApiService.getProductById(productId);
            if (this.product) {
                this.renderProductDetail();
            }
        }
    }

    renderProductDetail(): void {
        if (!this.product) return;

        document.getElementById('productName')!.textContent = this.product.name;
        document.getElementById('categoryBadge')!.textContent = this.capitalizeCategory(
            this.product.category
        );

        const stockStatus = document.getElementById('stockStatus')!;
        stockStatus.textContent = this.product.inStock ? 'In Stock' : 'Out of Stock';
        stockStatus.className = this.product.inStock ? 'stock-status in-stock' : 'stock-status out-of-stock';

        document.getElementById('ratingValue')!.textContent = `${this.product.rating}`;
        document.getElementById('reviewsCount')!.textContent = `${this.product.reviews} Reviews`;

        const currentPrice = document.getElementById('currentPrice')!;
        currentPrice.textContent = `₹${this.product.price}`;

        const originalPrice = document.getElementById('originalPrice')!;
        if (this.product.originalPrice) {
            originalPrice.textContent = `₹${this.product.originalPrice}`;
            const discount = Math.round(
                ((this.product.originalPrice - this.product.price) / this.product.originalPrice) * 100
            );
            document.getElementById('discount')!.textContent = `${discount}% OFF`;
        } else {
            originalPrice.style.display = 'none';
            document.getElementById('discount')!.style.display = 'none';
        }

        document.getElementById('description')!.textContent =
            this.product.description || 'Premium quality product from Thinkit';

        const features = ['Fresh and hygienic', 'Quality assured', 'Fast delivery', 'Best price'];
        const featuresList = document.getElementById('features') || document.createElement('ul');
        featuresList.innerHTML = features.map((feature) => `<li>${feature}</li>`).join('');

        document.getElementById('deliveryTime')!.textContent =
            this.product.deliveryTime || '10-15 minutes delivery';

        document.getElementById('imagePlaceholder')!.textContent = this.product.image;

        if (!this.product.inStock) {
            const addBtn = document.getElementById('addToCartBtn') as HTMLButtonElement;
            addBtn.disabled = true;
            addBtn.textContent = 'Out of Stock';
            addBtn.style.opacity = '0.5';
            addBtn.style.cursor = 'not-allowed';
        }
    }

    async loadRelatedProducts(): Promise<void> {
        if (!this.product) return;

        this.allProducts = await ApiService.getProducts(this.product.category);
        const related = this.allProducts.filter((p) => p.id !== this.product!.id).slice(0, 4);

        const relatedGrid = document.getElementById('relatedGrid');
        if (relatedGrid) {
            relatedGrid.innerHTML = related
                .map(
                    (product) => `
        <div class="product-card">
          <div class="product-image">${product.image}</div>
          <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">
              <span class="price-current">₹${product.price}</span>
            </div>
            <button class="btn-add-cart" onclick="productDetail.addRelatedToCart('${product.id}')">
              Add to Cart
            </button>
          </div>
        </div>
      `
                )
                .join('');
        }
    }

    setupEventListeners(): void {
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');

        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.handleSearch());
        }

        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if ((e as KeyboardEvent).key === 'Enter') {
                    this.handleSearch();
                }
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

    increaseQuantity(): void {
        this.quantity++;
        (document.getElementById('quantity') as HTMLInputElement).value = this.quantity.toString();
    }

    decreaseQuantity(): void {
        if (this.quantity > 1) {
            this.quantity--;
            (document.getElementById('quantity') as HTMLInputElement).value = this.quantity.toString();
        }
    }

    addToCart(): void {
        if (this.product && this.product.inStock) {
            StorageManager.addToCart({
                ...this.product,
                quantity: this.quantity
            });
            this.updateCartBadge();
            alert(`${this.product.name} added to cart!`);
            this.quantity = 1;
            (document.getElementById('quantity') as HTMLInputElement).value = '1';
        }
    }

    addRelatedToCart(productId: string): void {
        const product = this.allProducts.find((p) => p.id === productId);
        if (product) {
            StorageManager.addToCart({ ...product, quantity: 1 });
            this.updateCartBadge();
            alert(`${product.name} added to cart!`);
        }
    }

    addToWishlist(): void {
        if (this.product) {
            alert(`${this.product.name} added to wishlist!`);
        }
    }

    async handleSearch(): Promise<void> {
        const searchInput = document.getElementById('searchInput') as HTMLInputElement;

        if (searchInput && searchInput.value.trim()) {
            const query = searchInput.value.trim();
            window.location.href = `../products/products.html?search=${encodeURIComponent(query)}`;
        }
    }

    updateCartBadge(): void {
        const cart = StorageManager.getCart();
        const badge = document.getElementById('cartBadge');

        if (badge && cart.length > 0) {
            badge.textContent = cart.length.toString();
            badge.style.display = 'flex';
        } else if (badge) {
            badge.style.display = 'none';
        }
    }

    capitalizeCategory(category: string): string {
        return category.charAt(0).toUpperCase() + category.slice(1);
    }
}

let productDetail: ProductDetailPage;

document.addEventListener('DOMContentLoaded', () => {
    productDetail = new ProductDetailPage();
});

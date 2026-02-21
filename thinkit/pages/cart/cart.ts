import { StorageManager } from '../../js/utils/storage.js';

interface CartItem {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    category: string;
    image: string;
    quantity: number;
    deliveryTime?: string;
}

class CartPage {
    cartItems: CartItem[] = [];
    subtotal: number = 0;
    discount: number = 0;
    deliveryCharge: number = 0;

    constructor() {
        this.init();
    }

    async init(): Promise<void> {
        this.loadCart();
        this.setupEventListeners();
        this.renderCart();
        this.calculateTotals();
        this.updateCartBadge();
    }

    loadCart(): void {
        this.cartItems = StorageManager.getCart();
    }

    renderCart(): void {
        const cartItemsContainer = document.getElementById('cartItems');
        const emptyCart = document.getElementById('emptyCart');
        const checkoutBtn = document.getElementById('checkoutBtn') as HTMLButtonElement;

        if (this.cartItems.length === 0) {
            if (cartItemsContainer) cartItemsContainer.style.display = 'none';
            if (emptyCart) emptyCart.style.display = 'flex';
            if (checkoutBtn) {
                checkoutBtn.disabled = true;
            }
        } else {
            if (cartItemsContainer) {
                cartItemsContainer.style.display = 'flex';
                cartItemsContainer.innerHTML = this.cartItems
                    .map(
                        (item) => `
          <div class="cart-item">
            <div class="item-image">${item.image}</div>
            <div class="item-details">
              <div class="item-name">${item.name}</div>
              <div class="item-category">${this.capitalizeCategory(item.category)}</div>
              <div class="item-price">₹${item.price} per unit</div>
            </div>
            <div class="item-quantity">
              <button onclick="cart.decreaseQuantity('${item.id}')">−</button>
              <input type="number" value="${item.quantity}" readonly>
              <button onclick="cart.increaseQuantity('${item.id}')">+</button>
            </div>
            <div class="item-total">₹${item.price * item.quantity}</div>
            <button class="item-remove" onclick="cart.removeItem('${item.id}')">Remove</button>
          </div>
        `
                    )
                    .join('');
            }

            if (emptyCart) emptyCart.style.display = 'none';
            if (checkoutBtn) {
                checkoutBtn.disabled = false;
            }
        }
    }

    increaseQuantity(productId: string): void {
        StorageManager.updateQuantity(productId, (this.getItem(productId)?.quantity || 0) + 1);
        this.loadCart();
        this.renderCart();
        this.calculateTotals();
    }

    decreaseQuantity(productId: string): void {
        const item = this.getItem(productId);
        if (item && item.quantity > 1) {
            StorageManager.updateQuantity(productId, item.quantity - 1);
            this.loadCart();
            this.renderCart();
            this.calculateTotals();
        }
    }

    removeItem(productId: string): void {
        if (confirm('Are you sure you want to remove this item?')) {
            StorageManager.removeFromCart(productId);
            this.loadCart();
            this.renderCart();
            this.calculateTotals();
            this.updateCartBadge();
        }
    }

    getItem(productId: string): CartItem | undefined {
        return this.cartItems.find((item) => item.id === productId);
    }

    calculateTotals(): void {
        this.subtotal = this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        this.discount = 0; // Will be updated with promo codes

        // Free delivery on orders above 499
        this.deliveryCharge = this.subtotal >= 499 ? 0 : this.subtotal > 0 ? 40 : 0;

        const total = this.subtotal - this.discount + this.deliveryCharge;

        document.getElementById('subtotal')!.textContent = `₹${this.subtotal}`;
        document.getElementById('discount')!.textContent = `-₹${this.discount}`;
        document.getElementById('deliveryCharge')!.textContent =
            this.deliveryCharge === 0 ? 'Free' : `₹${this.deliveryCharge}`;
        document.getElementById('totalAmount')!.textContent = `₹${total}`;
    }

    applyPromo(): void {
        const promoInput = document.getElementById('promoCode') as HTMLInputElement;
        const code = promoInput.value.trim().toUpperCase();

        if (code === 'WELCOME30') {
            this.discount = Math.floor(this.subtotal * 0.3);
            alert('Promo code applied! 30% discount granted.');
        } else if (code === 'SAVE10') {
            this.discount = Math.floor(this.subtotal * 0.1);
            alert('Promo code applied! 10% discount granted.');
        } else if (code === '') {
            alert('Please enter a promo code');
        } else {
            alert('Invalid promo code');
            this.discount = 0;
        }

        this.calculateTotals();
        promoInput.value = '';
    }

    proceedToCheckout(): void {
        if (this.cartItems.length > 0) {
            window.location.href = '../checkout/checkout.html';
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

        const profileBtn = document.getElementById('profileBtn');
        if (profileBtn) {
            profileBtn.addEventListener('click', () => {
                window.location.href = '../profile/profile.html';
            });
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

let cart: CartPage;

document.addEventListener('DOMContentLoaded', () => {
    cart = new CartPage();
});

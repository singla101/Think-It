import { StorageManager } from '../../js/utils/storage.js';
class CheckoutPage {
    constructor() {
        this.cartItems = [];
        this.subtotal = 0;
        this.deliveryCharge = 0;
        this.init();
    }
    async init() {
        this.loadCart();
        this.setupEventListeners();
        this.renderOrderSummary();
        this.calculateTotals();
        this.updateCartBadge();
    }
    loadCart() {
        this.cartItems = StorageManager.getCart();
    }
    renderOrderSummary() {
        const summaryItems = document.getElementById('summaryItems');
        if (summaryItems) {
            summaryItems.innerHTML = this.cartItems
                .map((item) => `
        <div class="summary-item-row">
          <span>${item.name} x ${item.quantity}</span>
          <span>₹${item.price * item.quantity}</span>
        </div>
      `)
                .join('');
        }
    }
    calculateTotals() {
        this.subtotal = this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        this.deliveryCharge = this.subtotal >= 499 ? 0 : this.subtotal > 0 ? 40 : 0;
        const total = this.subtotal + this.deliveryCharge;
        document.getElementById('subtotal').textContent = `₹${this.subtotal}`;
        document.getElementById('deliveryCharge').textContent =
            this.deliveryCharge === 0 ? 'Free' : `₹${this.deliveryCharge}`;
        document.getElementById('totalAmount').textContent = `₹${total}`;
    }
    placeOrder() {
        const fullName = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const address = document.getElementById('address').value.trim();
        const city = document.getElementById('city').value.trim();
        const postalCode = document.getElementById('postalCode').value.trim();
        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
        // Validation
        if (!fullName || !phone || !email || !address || !city || !postalCode) {
            alert('Please fill in all delivery address fields');
            return;
        }
        if (!/^\d{10}$/.test(phone)) {
            alert('Please enter a valid 10-digit phone number');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        if (this.cartItems.length === 0) {
            alert('Your cart is empty');
            return;
        }
        // Create order
        const orderId = 'TH' + Date.now();
        const order = {
            id: orderId,
            items: this.cartItems,
            subtotal: this.subtotal,
            deliveryCharge: this.deliveryCharge,
            total: this.subtotal + this.deliveryCharge,
            deliveryAddress: {
                fullName,
                phone,
                email,
                address,
                city,
                postalCode
            },
            paymentMethod,
            orderDate: new Date().toISOString(),
            estimatedDelivery: this.getEstimatedDeliveryTime()
        };
        // Save order to localStorage
        const orders = JSON.parse(localStorage.getItem('thinkit_orders') || '[]');
        orders.push(order);
        localStorage.setItem('thinkit_orders', JSON.stringify(orders));
        // Clear cart
        StorageManager.clearCart();
        // Show success message and redirect
        alert(`Order placed successfully!\n\nOrder ID: ${orderId}\nEstimated Delivery: ${order.estimatedDelivery}`);
        window.location.href = `../profile/profile.html?orderid=${orderId}`;
    }
    getEstimatedDeliveryTime() {
        const now = new Date();
        const deliveryTime = new Date(now.getTime() + 15 * 60000); // 15 minutes from now
        return deliveryTime.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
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
    async handleSearch() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput && searchInput.value.trim()) {
            const query = searchInput.value.trim();
            window.location.href = `../products/products.html?search=${encodeURIComponent(query)}`;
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
}
let checkout;
document.addEventListener('DOMContentLoaded', () => {
    checkout = new CheckoutPage();
});
//# sourceMappingURL=checkout.js.map
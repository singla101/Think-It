import { StorageManager } from '../../js/utils/storage.js';
class ProfilePage {
    constructor() {
        this.currentTab = 'orders';
        this.orders = [];
        this.init();
    }
    async init() {
        this.setupEventListeners();
        this.loadOrders();
        this.updateCartBadge();
        this.loadAccountInfo();
    }
    loadOrders() {
        this.orders = JSON.parse(localStorage.getItem('thinkit_orders') || '[]');
        this.renderOrders();
    }
    renderOrders() {
        const ordersList = document.getElementById('ordersList');
        const noOrders = document.getElementById('noOrders');
        if (this.orders.length === 0) {
            if (ordersList)
                ordersList.style.display = 'none';
            if (noOrders)
                noOrders.style.display = 'block';
        }
        else {
            if (noOrders)
                noOrders.style.display = 'none';
            if (ordersList) {
                ordersList.innerHTML = this.orders
                    .reverse()
                    .map((order) => `
          <div class="order-card">
            <div class="order-header">
              <div>
                <div class="order-id">Order #${order.id}</div>
                <div class="order-date">${new Date(order.orderDate).toLocaleDateString()}</div>
              </div>
              <span class="order-status delivered">Delivered</span>
            </div>

            <div class="order-items">
              ${order.items
                    .map((item) => `
                <div class="order-item">
                  <span>${item.name} x ${item.quantity}</span>
                  <span>₹${item.price * item.quantity}</span>
                </div>
              `)
                    .join('')}
            </div>

            <div class="order-total">
              <span>Total:</span>
              <span>₹${order.total}</span>
            </div>

            <div class="order-actions">
              <button onclick="profile.viewOrderDetails('${order.id}')">View Details</button>
              <button onclick="profile.reorderItems('${order.id}')">Reorder</button>
            </div>
          </div>
        `)
                    .join('');
            }
        }
    }
    viewOrderDetails(orderId) {
        const order = this.orders.find((o) => o.id === orderId);
        if (order) {
            alert(`Order Details\n\nID: ${order.id}\nAddress: ${order.deliveryAddress.address}, ${order.deliveryAddress.city}\nTotal: ₹${order.total}\nEstimated Delivery: ${order.estimatedDelivery}`);
        }
    }
    reorderItems(orderId) {
        const order = this.orders.find((o) => o.id === orderId);
        if (order) {
            order.items.forEach((item) => {
                StorageManager.addToCart({ ...item, quantity: 1 });
            });
            this.updateCartBadge();
            alert('Items added to cart!');
            window.location.href = '../cart/cart.html';
        }
    }
    switchTab(tabName) {
        this.currentTab = tabName;
        // Hide all tabs
        const tabs = document.querySelectorAll('.tab-content');
        tabs.forEach((tab) => tab.classList.remove('active'));
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach((btn) => btn.classList.remove('active'));
        // Show selected tab
        const selectedTab = document.getElementById(tabName + 'Tab');
        if (selectedTab)
            selectedTab.classList.add('active');
        // Activate button
        if (event && event.target) {
            event.target.classList.add('active');
        }
    }
    loadAccountInfo() {
        const accountName = document.getElementById('accountName');
        const accountEmail = document.getElementById('accountEmail');
        const accountPhone = document.getElementById('accountPhone');
        const user = StorageManager.getUser();
        if (user) {
            if (accountName)
                accountName.value = user.name || '';
            if (accountEmail)
                accountEmail.value = user.email || '';
            if (accountPhone)
                accountPhone.value = user.phone || '';
        }
        else {
            if (accountName)
                accountName.value = 'Guest User';
            if (accountEmail)
                accountEmail.value = 'guest@thinkit.com';
            if (accountPhone)
                accountPhone.value = '';
        }
        const accountForm = document.getElementById('accountForm');
        if (accountForm) {
            accountForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveAccountInfo();
            });
        }
    }
    saveAccountInfo() {
        const accountName = document.getElementById('accountName').value.trim();
        const accountEmail = document.getElementById('accountEmail').value.trim();
        const accountPhone = document.getElementById('accountPhone').value.trim();
        if (!accountName || !accountEmail || !accountPhone) {
            alert('Please fill in all fields');
            return;
        }
        const user = {
            name: accountName,
            email: accountEmail,
            phone: accountPhone
        };
        StorageManager.setUser(user);
        alert('Account information saved successfully!');
    }
    addAddress() {
        alert('Address management feature coming soon!');
    }
    logout() {
        if (confirm('Are you sure you want to logout?')) {
            StorageManager.logout();
            window.location.href = '../../index.html';
        }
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
let profile;
document.addEventListener('DOMContentLoaded', () => {
    profile = new ProfilePage();
});
//# sourceMappingURL=profile.js.map
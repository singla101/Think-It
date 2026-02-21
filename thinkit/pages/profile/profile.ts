import { StorageManager } from '../../js/utils/storage.js';

interface Order {
    id: string;
    items: any[];
    total: number;
    deliveryAddress: {
        fullName: string;
        address: string;
        city: string;
    };
    orderDate: string;
    estimatedDelivery: string;
}

class ProfilePage {
    currentTab: string = 'orders';
    orders: Order[] = [];

    constructor() {
        this.init();
    }

    async init(): Promise<void> {
        this.setupEventListeners();
        this.loadOrders();
        this.updateCartBadge();
        this.loadAccountInfo();
    }

    loadOrders(): void {
        this.orders = JSON.parse(localStorage.getItem('thinkit_orders') || '[]');
        this.renderOrders();
    }

    renderOrders(): void {
        const ordersList = document.getElementById('ordersList');
        const noOrders = document.getElementById('noOrders');

        if (this.orders.length === 0) {
            if (ordersList) ordersList.style.display = 'none';
            if (noOrders) noOrders.style.display = 'block';
        } else {
            if (noOrders) noOrders.style.display = 'none';
            if (ordersList) {
                ordersList.innerHTML = this.orders
                    .reverse()
                    .map(
                        (order) => `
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
                                .map(
                                    (item: any) => `
                <div class="order-item">
                  <span>${item.name} x ${item.quantity}</span>
                  <span>₹${item.price * item.quantity}</span>
                </div>
              `
                                )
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
        `
                    )
                    .join('');
            }
        }
    }

    viewOrderDetails(orderId: string): void {
        const order = this.orders.find((o) => o.id === orderId);
        if (order) {
            alert(
                `Order Details\n\nID: ${order.id}\nAddress: ${order.deliveryAddress.address}, ${order.deliveryAddress.city}\nTotal: ₹${order.total}\nEstimated Delivery: ${order.estimatedDelivery}`
            );
        }
    }

    reorderItems(orderId: string): void {
        const order = this.orders.find((o) => o.id === orderId);
        if (order) {
            order.items.forEach((item: any) => {
                StorageManager.addToCart({ ...item, quantity: 1 });
            });
            this.updateCartBadge();
            alert('Items added to cart!');
            window.location.href = '../cart/cart.html';
        }
    }

    switchTab(tabName: string): void {
        this.currentTab = tabName;

        // Hide all tabs
        const tabs = document.querySelectorAll('.tab-content');
        tabs.forEach((tab) => tab.classList.remove('active'));

        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach((btn) => btn.classList.remove('active'));

        // Show selected tab
        const selectedTab = document.getElementById(tabName + 'Tab');
        if (selectedTab) selectedTab.classList.add('active');

        // Activate button
        if (event && (event as any).target) {
            ((event as any).target as HTMLElement).classList.add('active');
        }
    }

    loadAccountInfo(): void {
        const accountName = document.getElementById('accountName') as HTMLInputElement;
        const accountEmail = document.getElementById('accountEmail') as HTMLInputElement;
        const accountPhone = document.getElementById('accountPhone') as HTMLInputElement;

        const user = StorageManager.getUser();

        if (user) {
            if (accountName) accountName.value = user.name || '';
            if (accountEmail) accountEmail.value = user.email || '';
            if (accountPhone) accountPhone.value = user.phone || '';
        } else {
            if (accountName) accountName.value = 'Guest User';
            if (accountEmail) accountEmail.value = 'guest@thinkit.com';
            if (accountPhone) accountPhone.value = '';
        }

        const accountForm = document.getElementById('accountForm') as HTMLFormElement;
        if (accountForm) {
            accountForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveAccountInfo();
            });
        }
    }

    saveAccountInfo(): void {
        const accountName = (document.getElementById('accountName') as HTMLInputElement).value.trim();
        const accountEmail = (document.getElementById('accountEmail') as HTMLInputElement).value.trim();
        const accountPhone = (document.getElementById('accountPhone') as HTMLInputElement).value.trim();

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

    addAddress(): void {
        alert('Address management feature coming soon!');
    }

    logout(): void {
        if (confirm('Are you sure you want to logout?')) {
            StorageManager.logout();
            window.location.href = '../../index.html';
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
}

let profile: ProfilePage;

document.addEventListener('DOMContentLoaded', () => {
    profile = new ProfilePage();
});

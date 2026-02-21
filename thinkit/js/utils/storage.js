// Local Storage utilities for cart and user data
export class StorageManager {
    static setCart(items) {
        localStorage.setItem('thinkit_cart', JSON.stringify(items));
    }
    static getCart() {
        const cart = localStorage.getItem('thinkit_cart');
        return cart ? JSON.parse(cart) : [];
    }
    static addToCart(product) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += product.quantity || 1;
        }
        else {
            cart.push({ ...product, quantity: product.quantity || 1 });
        }
        this.setCart(cart);
    }
    static removeFromCart(productId) {
        const cart = this.getCart();
        const filtered = cart.filter(item => item.id !== productId);
        this.setCart(filtered);
    }
    static updateQuantity(productId, quantity) {
        const cart = this.getCart();
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.removeFromCart(productId);
            }
            else {
                this.setCart(cart);
            }
        }
    }
    static clearCart() {
        localStorage.setItem('thinkit_cart', JSON.stringify([]));
    }
    static setUser(user) {
        localStorage.setItem('thinkit_user', JSON.stringify(user));
    }
    static getUser() {
        const user = localStorage.getItem('thinkit_user');
        return user ? JSON.parse(user) : null;
    }
    static logout() {
        localStorage.removeItem('thinkit_user');
        localStorage.removeItem('thinkit_cart');
    }
}
//# sourceMappingURL=storage.js.map
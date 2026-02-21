// Local Storage utilities for cart, wishlist and user data

export class StorageManager {
    static setCart(items: any[]): void {
        localStorage.setItem('thinkit_cart', JSON.stringify(items));
    }

    static getCart(): any[] {
        const cart = localStorage.getItem('thinkit_cart');
        return cart ? JSON.parse(cart) : [];
    }

    static addToCart(product: any): void {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += product.quantity || 1;
        } else {
            cart.push({ ...product, quantity: product.quantity || 1 });
        }

        this.setCart(cart);
    }

    static removeFromCart(productId: string): void {
        const cart = this.getCart();
        const filtered = cart.filter(item => item.id !== productId);
        this.setCart(filtered);
    }

    static updateQuantity(productId: string, quantity: number): void {
        const cart = this.getCart();
        const item = cart.find(item => item.id === productId);

        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.removeFromCart(productId);
            } else {
                this.setCart(cart);
            }
        }
    }

    static clearCart(): void {
        localStorage.setItem('thinkit_cart', JSON.stringify([]));
    }

    // Wishlist management
    static getWishlist(): any[] {
        const wishlist = localStorage.getItem('thinkit_wishlist');
        return wishlist ? JSON.parse(wishlist) : [];
    }

    static addToWishlist(product: any): void {
        const wishlist = this.getWishlist();
        const exists = wishlist.find(item => item.id === product.id);
        if (!exists) {
            wishlist.push(product);
            localStorage.setItem('thinkit_wishlist', JSON.stringify(wishlist));
        }
    }

    static removeFromWishlist(productId: string): void {
        const wishlist = this.getWishlist();
        const filtered = wishlist.filter(item => item.id !== productId);
        localStorage.setItem('thinkit_wishlist', JSON.stringify(filtered));
    }

    static isInWishlist(productId: string): boolean {
        const wishlist = this.getWishlist();
        return wishlist.some(item => item.id === productId);
    }

    static clearWishlist(): void {
        localStorage.setItem('thinkit_wishlist', JSON.stringify([]));
    }

    static setUser(user: any): void {
        localStorage.setItem('thinkit_user', JSON.stringify(user));
    }

    static getUser(): any {
        const user = localStorage.getItem('thinkit_user');
        return user ? JSON.parse(user) : null;
    }

    static logout(): void {
        localStorage.removeItem('thinkit_user');
        localStorage.removeItem('thinkit_cart');
        localStorage.removeItem('thinkit_wishlist');
    }
}

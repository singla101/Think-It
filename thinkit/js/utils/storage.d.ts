export declare class StorageManager {
    static setCart(items: any[]): void;
    static getCart(): any[];
    static addToCart(product: any): void;
    static removeFromCart(productId: string): void;
    static updateQuantity(productId: string, quantity: number): void;
    static clearCart(): void;
    static setUser(user: any): void;
    static getUser(): any;
    static logout(): void;
}
//# sourceMappingURL=storage.d.ts.map
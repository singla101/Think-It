export interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    category: string;
    image: string;
    rating: number;
    reviews: number;
    inStock: boolean;
    description?: string;
    deliveryTime?: string;
}
export declare class ApiService {
    static getProducts(category?: string): Promise<Product[]>;
    static getProductById(id: string): Promise<Product | null>;
    static getCategories(): Promise<string[]>;
    static searchProducts(query: string): Promise<Product[]>;
}
//# sourceMappingURL=api.d.ts.map
// Mock API functions for quick commerce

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

// Mock product data
const mockProducts: Product[] = [
    {
        id: '1',
        name: 'Fresh Tomatoes',
        price: 45,
        originalPrice: 60,
        category: 'vegetables',
        image: '🍅',
        rating: 4.5,
        reviews: 128,
        inStock: true,
        description: 'Fresh red tomatoes sourced daily',
        deliveryTime: '10-15 mins'
    },
    {
        id: '2',
        name: 'Organic Milk',
        price: 65,
        originalPrice: 75,
        category: 'dairy',
        image: '🥛',
        rating: 4.7,
        reviews: 256,
        inStock: true,
        description: 'Pure organic milk from local farms',
        deliveryTime: '10-15 mins'
    },
    {
        id: '3',
        name: 'Whole Wheat Bread',
        price: 35,
        originalPrice: 45,
        category: 'bakery',
        image: '🍞',
        rating: 4.3,
        reviews: 89,
        inStock: true,
        description: 'Freshly baked whole wheat bread',
        deliveryTime: '10-15 mins'
    },
    {
        id: '4',
        name: 'Bananas (1kg)',
        price: 50,
        originalPrice: 70,
        category: 'fruits',
        image: '🍌',
        rating: 4.6,
        reviews: 342,
        inStock: true,
        description: 'Fresh yellow bananas',
        deliveryTime: '10-15 mins'
    },
    {
        id: '5',
        name: 'Apple Juice',
        price: 120,
        originalPrice: 150,
        category: 'beverages',
        image: '🧃',
        rating: 4.4,
        reviews: 167,
        inStock: true,
        description: 'Fresh pressed apple juice',
        deliveryTime: '10-15 mins'
    },
    {
        id: '6',
        name: 'Cheddar Cheese',
        price: 180,
        originalPrice: 220,
        category: 'dairy',
        image: '🧀',
        rating: 4.5,
        reviews: 95,
        inStock: true,
        description: 'Premium cheddar cheese',
        deliveryTime: '10-15 mins'
    },
    {
        id: '7',
        name: 'Eggs (6 count)',
        price: 55,
        originalPrice: 65,
        category: 'dairy',
        image: '🥚',
        rating: 4.8,
        reviews: 428,
        inStock: true,
        description: 'Fresh farm eggs',
        deliveryTime: '10-15 mins'
    },
    {
        id: '8',
        name: 'Carrots (500g)',
        price: 30,
        originalPrice: 40,
        category: 'vegetables',
        image: '🥕',
        rating: 4.4,
        reviews: 112,
        inStock: true,
        description: 'Fresh organic carrots',
        deliveryTime: '10-15 mins'
    }
];

export class ApiService {
    static async getProducts(category?: string): Promise<Product[]> {
        // Simulate API call delay
        return new Promise(resolve => {
            setTimeout(() => {
                if (category) {
                    resolve(mockProducts.filter(p => p.category === category));
                } else {
                    resolve(mockProducts);
                }
            }, 300);
        });
    }

    static async getProductById(id: string): Promise<Product | null> {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(mockProducts.find(p => p.id === id) || null);
            }, 200);
        });
    }

    static async getCategories(): Promise<string[]> {
        return new Promise(resolve => {
            setTimeout(() => {
                const categories = [...new Set(mockProducts.map(p => p.category))];
                resolve(categories);
            }, 100);
        });
    }

    static async searchProducts(query: string): Promise<Product[]> {
        return new Promise(resolve => {
            setTimeout(() => {
                const results = mockProducts.filter(p =>
                    p.name.toLowerCase().includes(query.toLowerCase())
                );
                resolve(results);
            }, 300);
        });
    }
}

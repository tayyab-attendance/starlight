export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

export const products: Product[] = [
    {
        id: "1",
        name: "Premium Wireless Headphones",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
        category: "Electronics"
    },
    {
        id: "2",
        name: "Minimalist Watch",
        description: "Elegant minimalist design with leather strap and water resistance.",
        price: 149.50,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
        category: "Accessories"
    },
    {
        id: "3",
        name: "Smart Fitness Tracker",
        description: "Track your daily activity, heart rate, and sleep patterns.",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?q=80&w=800&auto=format&fit=crop",
        category: "Electronics"
    },
    {
        id: "4",
        name: "Canvas Backpack",
        description: "Durable canvas backpack suitable for everyday commute or weekend trips.",
        price: 65.00,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
        category: "Bags"
    },
    {
        id: "5",
        name: "Ceramic Coffee Mug",
        description: "Handcrafted ceramic mug, perfect for your morning coffee or tea.",
        price: 24.00,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=800&auto=format&fit=crop",
        category: "Home"
    },
    {
        id: "6",
        name: "Sunglasses",
        description: "Classic polarized sunglasses providing 100% UV protection.",
        price: 55.00,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop",
        category: "Accessories"
    }
];
import type { Product } from "../types/types";

const API_URL = 'http://localhost:3000/products';

export const fetchProducts = async (): Promise<Product[]> => {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Error of load all products`);
    return res.json();
}

export const fetchProductById = async (id: number): Promise<Product> => {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error('Error of load product by id');
    return res.json();
} 

export const updateProductStock = async (id: number, inStock: boolean): Promise<Product> => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inStock })
    })
    if (!res.ok) throw new Error('Error of load stock state');
    return res.json();
}
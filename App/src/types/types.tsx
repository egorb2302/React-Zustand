export interface Product {
    id: number,
    name: string,
    price: number,
    image?: string,
    category: string,
    inStock: boolean
}

export interface CartItem extends Product {
    quantity: number
}

export interface CartItemProps {
    item: CartItem
}

export interface CartStore {
    items: CartItem[],
    addItem: (product: Product) => void,
    removeItem: (id: number) => void,
    updateQuantity: (id: number, quantity: number) => void,
    clearCart: () => void,
    getTotalPrice: () => number,
    getTotalItems: () => number
}
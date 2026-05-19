import { create } from 'zustand';
import type { CartStore, Product } from '../types/types';
import { persist } from 'zustand/middleware';

const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (product: Product) => {
                const { items } = get();
                const existingItem = items.find(item => item.id === product.id);

                if (existingItem) {
                    set({
                        items: items.map(item =>
                            item.id === product.id
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        ),
                    });
                } else {
                    set({
                        items: [...items, { ...product, quantity: 1 }]
                    });
                }
            },
            removeItem: (id: number) => {
                set({
                    items: get().items.filter(item => item.id !== id)
                });
            },
            updateQuantity: (id: number, quantity: number) => {
                if (quantity <= 0) {
                    get().removeItem(id);
                    return
                }

                set({
                    items: get().items.map(item => {
                        if (item.id === id) {
                            return {...item, quantity}
                        } else {
                            return item
                        }
                    })
                })
            },
            clearCart: () => {
                set({ items : [] })
            },
            getTotalPrice: () => {
                return get().items.reduce(
                    (total, item) => total + (item.price * item.quantity),
                    0
                )
            },
            getTotalItems: () => {
                return get().items.reduce(
                    (total, item) => total + item.quantity,
                    0
                )
            }
        }),
        {
            name: 'cart-storage'
        }
    )
)

export default useCartStore;
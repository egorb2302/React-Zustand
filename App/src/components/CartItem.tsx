import useCartStore from "../stores/cartStore";
import type { CartItemProps } from "../types/types";

export default function CartItem({ item }: CartItemProps) {
    const { updateQuantity, removeItem } = useCartStore();

    return (
        <div>
            <div>
                <h1>{item.name}</h1>
                <h3>Price: {item.price}</h3>
            </div>
            <div>
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    -
                </button>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                </button>
                <button onClick={() => removeItem(item.id)}>
                    Delete
                </button>
            </div>
            <div>
                Total: <strong>{`${(item.price * item.quantity).toFixed(2)}`}</strong>
            </div>
        </div>
    )
}
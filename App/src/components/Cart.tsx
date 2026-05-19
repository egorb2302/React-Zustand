import { Link } from "react-router-dom";
import useCartStore from "../stores/cartStore";
import CartItem from './CartItem';

export default function Cart() {
    const { items, clearCart, getTotalItems, getTotalPrice } = useCartStore();

    if (items.length <= 0) {
        return (
            <div>
                <div>
                    <h1>Cart</h1>
                    <h2>Your cart is empty.</h2>
                </div>
                <Link to="/products">
                    <button>Back to Products</button>
                </Link>
            </div>
        )
    }

    return (
        <div>
            <h1>Cart</h1>
            <p>{`${getTotalItems()} of products in cart`}</p>
            {items.map(item => (
                <CartItem key={item.id} item={item}/>
            ))}
            <div>
                <h3>Total price: {getTotalPrice()}</h3>
            </div>
            <div>
                <button onClick={() => clearCart()}>Clear Cart</button>
            </div>
            <Link to="/products">
                <button>Back to Products</button>
            </Link>
        </div>
    )
}
import { useQuery } from '@tanstack/react-query';
import useCartStore from '../stores/cartStore';
import { fetchProducts } from '../api/products';
import { Link } from 'react-router-dom';

export default function ProductList() {
    const addItem = useCartStore((state) => state.addItem);

    const { data: products, isLoading, error } = useQuery({
        queryKey: ['products'],
        queryFn: fetchProducts,
    });

    if (isLoading) return <div>Loading...</div>
    if (error) throw new Error(`Error ${error.message}`)

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <h1 style={{paddingLeft: '150px'}}>All Products</h1>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)'}}>
                {products?.map(product => (
                    <div key={product.id} style={{display: 'flex', 
                    flexDirection: 'column', alignItems: 'center', border: '2px dotted black'}}>
                        <h3>{product.name}</h3>
                        <h4>Price: {product.price}</h4>
                        <p>Category: {product.category}</p>
                        <p>Availeble: {product.inStock ? 'Availeble✅' : 'For order❌'}</p>
                        <div onClick={() => addItem(product)}>Add to Cart</div>
                    </div>
                ))}
            </div>
            <Link to="/products/cart">
                <button>Cart</button>
            </Link>
        </div>
    )
}
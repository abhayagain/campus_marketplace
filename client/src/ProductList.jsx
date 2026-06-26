import { useEffect, useState } from 'react';
import API from './api';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        API.get('/products')
            .then(res => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    // 1. Loading State
    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading marketplace...</div>;

    // 2. Empty State
    if (products.length === 0) return <div style={{ textAlign: 'center', marginTop: '50px' }}>No items listed yet!</div>;

    return (
        <div className="product-grid">
            {products.map((product) => (
                <div key={product._id} className="product-card">
                    {product.imageUrl && <img src={product.imageUrl} alt={product.title} />}
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                    <strong>${product.price}</strong>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
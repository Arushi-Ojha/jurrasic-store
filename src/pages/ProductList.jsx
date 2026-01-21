import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading-screen">ACCESSING MAINFRAME DATABASE...</div>;

  return (
    <div className="container">
      <h2 className="system-text" style={{ borderBottom: '1px solid #444', paddingBottom: '10px' }}>AVAILABLE ASSETS</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ background: '#222', border: '1px solid #444', padding: '15px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '150px', background: '#fff', padding: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <img src={product.image} alt={product.title} style={{ maxHeight: '100%', maxWidth: '100%' }} />
            </div>
            <h3 style={{ fontSize: '1rem', margin: '10px 0', color: 'var(--park-yellow)' }}>{product.title.substring(0, 30)}...</h3>
            <p style={{ color: '#888', fontSize: '0.9rem', flexGrow: 1 }}>{product.category.toUpperCase()}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
              <span style={{ fontWeight: 'bold' }}>${product.price}</span>
              <button onClick={() => addToCart(product)} className="btn btn-primary" style={{ fontSize: '0.8rem' }}>ADD TO CRATE</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
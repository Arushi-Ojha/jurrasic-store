import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';

function CartPage() {
  const { cart, removeFromCart, total, clearCart } = useContext(CartContext);

  if (cart.length === 0) return <div className="container system-text">SUPPLY CRATE IS EMPTY.</div>;

  return (
    <div className="container">
      <h2 className="system-text">SUPPLY CRATE MANIFEST</h2>
      <div style={{ background: '#222', padding: '20px', borderRadius: '5px', marginTop: '20px' }}>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #444', padding: '10px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <img src={item.image} style={{ width: '50px', height: '50px', objectFit: 'contain', background: '#fff' }} />
              <div>
                <h4>{item.title.substring(0, 20)}...</h4>
                <p style={{ color: 'var(--park-yellow)' }}>${item.price} x {item.qty}</p>
              </div>
            </div>
            <button onClick={() => removeFromCart(item.id)} className="btn btn-danger">EJECT</button>
          </div>
        ))}
        
        <div style={{ marginTop: '20px', textAlign: 'right', borderTop: '2px solid var(--park-yellow)', paddingTop: '10px' }}>
          <h3>TOTAL CREDITS: ${total.toFixed(2)}</h3>
          <div style={{ marginTop: '15px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button onClick={clearCart} className="btn" style={{ background: '#444', color: '#fff' }}>ABORT</button>
            <Link to="/checkout" className="btn btn-primary">INITIATE EXTRACTION</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
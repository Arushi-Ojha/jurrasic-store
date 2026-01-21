import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, LogOut, User } from 'lucide-react'; // Icon library
import { CartContext } from '../contexts/CartContext';
import { AuthContext } from '../contexts/AuthContext';

function Navbar() {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{ background: '#000', padding: '15px 20px', borderBottom: '3px solid var(--park-yellow)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1 className="system-text" style={{ fontSize: '1.5rem' }}>
          <span style={{ color: 'var(--park-red)' }}>InGen</span> SUPPLY DEPOT
        </h1>
      </Link>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/products" className="system-text" style={{ textDecoration: 'none' }}>CATALOG</Link>
        
        <Link to="/cart" style={{ textDecoration: 'none', color: '#fff', position: 'relative' }}>
          <ShoppingCart />
          {cart.length > 0 && (
            <span style={{ position: 'absolute', top: '-10px', right: '-10px', background: 'var(--park-red)', borderRadius: '50%', padding: '2px 6px', fontSize: '0.8rem' }}>
              {cart.length}
            </span>
          )}
        </Link>

        {user ? (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#888' }}>ID: {user.username}</span>
            <button onClick={logout} className="btn btn-danger" style={{ padding: '5px 10px' }}><LogOut size={16}/></button>
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary" style={{ padding: '5px 15px', textDecoration: 'none' }}>ACCESS</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
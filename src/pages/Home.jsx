import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>
      <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Jurassic_Park_%28logo%29.png" alt="Logo" style={{ width: '150px', marginBottom: '20px' }} />
      <h1 style={{ fontSize: '3rem', textTransform: 'uppercase' }}>Welcome to Jurassic Park</h1>
      <p className="system-text">Secure Access Terminal // Authorized Personnel Only</p>
      
      <div style={{ marginTop: '40px', padding: '20px', border: '2px dashed var(--park-yellow)' }}>
        <h2 className="danger-text">NOTICE:</h2>
        <p>Due to recent tropical storms, delivery to Isla Nublar may be delayed.</p>
        <p>Ensure all survival gear is checked before leaving the compound.</p>
      </div>

      <Link to="/products" className="btn btn-primary" style={{ marginTop: '30px', display: 'inline-block', fontSize: '1.2rem' }}>
        ACCESS SUPPLY CATALOG
      </Link>
    </div>
  );
}

export default Home;
import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [username, setUsername] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    login({ username });
    navigate('/');
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '50px', textAlign: 'center' }}>
      <h2 className="system-text">SYSTEM ACCESS</h2>
      <form onSubmit={handleLogin} style={{ marginTop: '20px' }}>
        <input 
          type="text" 
          placeholder="Enter ID (e.g., Nedry)" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '10px', width: '100%', marginBottom: '10px' }}
        />
        <button className="btn btn-primary" style={{ width: '100%' }}>LOGIN</button>
      </form>
    </div>
  );
}

export default Login;
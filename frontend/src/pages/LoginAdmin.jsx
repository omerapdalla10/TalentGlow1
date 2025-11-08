import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginAdmin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:3000/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      // Hubi in role uu yahay admin
      if (data.data?.user?.role === 'admin') {
        localStorage.setItem('token', data.token);
        navigate('/admin'); // bedel route-ka haddii loo baahdo
      } else {
        setError('You are not authorized. Only admins can access this panel.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-CustomBlue">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-CustomBlue text-center">Admin Login</h2>
        {error && <div className="mb-4 text-red-600 text-center">{error}</div>}
        <div className="mb-4">
          <label className="block text-CustomBlue mb-2">Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full p-3 border border-CustomBlue rounded-lg" />
        </div>
        <div className="mb-6">
          <label className="block text-CustomBlue mb-2">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full p-3 border border-CustomBlue rounded-lg" />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-CustomGreen text-CustomBlue font-bold py-3 rounded-lg hover:bg-green-400 transition-colors">
          {loading ? 'Logging in...' : 'Login as Admin'}
        </button>
      </form>
    </div>
  );
};

export default LoginAdmin; 
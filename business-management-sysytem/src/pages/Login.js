// src/pages/Login.js
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // If caller passed a role as query param (e.g. /login?role=manager), forward it to register link
  const params = new URLSearchParams(location.search);
  const incomingRole = params.get('role');
  const registerUrl = incomingRole ? `/user/new?role=${encodeURIComponent(incomingRole)}` : '/user/new';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    console.log('📝 Login form submitted with email:', email);

    try {
      const result = await login(email, password);
      console.log('📊 Login result:', result);
      
      if (result.success) {
        console.log('✅ Login successful for user:', result.user);
        // Check user role and navigate accordingly
        if (result.user?.role === 'ACCOUNTANT') {
          console.log('📊 User is ACCOUNTANT, navigating to accountant dashboard...');
          navigate('/accountant-dashboard');
        } else if (result.user?.role === 'MANAGER') {
          console.log('📊 User is MANAGER, navigating to manager dashboard...');
          navigate('/manager-dashboard');
        } else {
          console.log('👥 User role:', result.user?.role, ', navigating to main dashboard...');
          navigate('/dashboard');
        }
      } else {
        console.error('❌ Login failed with error:', result.error);
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      console.error('❌ Login error:', err);
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            ERP System Login
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your account
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-700">{error}</div>
            </div>
          )}
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
          <div className="text-sm text-center">
            <div className="mb-2">
              <Link to="/forgot-password" className="text-sm text-indigo-600 hover:text-indigo-700">Forgot password?</Link>
            </div>
            <span className="text-gray-600">Don't have an account? </span>
            <Link to={registerUrl} className="text-indigo-600 hover:text-indigo-700 font-medium">Register</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Login;
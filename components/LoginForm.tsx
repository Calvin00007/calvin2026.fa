
import React, { useState } from 'react';
import { User } from '../types';

interface LoginFormProps {
  onLogin: (user: User) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate strong/encrypted password check and network delay
    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        onLogin({ username: 'Chief Mechanic', role: 'admin' });
      } else {
        setError('Invalid username or password. (Hint: admin / admin123)');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 bg-emerald-900 flex items-center justify-center p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full -mr-32 -mt-32 opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-800 rounded-full -ml-48 -mb-48 opacity-10"></div>
        
        <div className="max-w-md relative z-10">
          <h1 className="text-5xl font-black mb-6">SmartPark</h1>
          <p className="text-emerald-300 text-lg mb-8 leading-relaxed">
            The next generation of Car Repair & Payment Management for the modern Rwandan garage.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-emerald-100">
              <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center font-bold">1</div>
              <span>Digital Car Registration</span>
            </div>
            <div className="flex items-center gap-4 text-emerald-100">
              <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center font-bold">2</div>
              <span>Seamless Payment Tracking</span>
            </div>
            <div className="flex items-center gap-4 text-emerald-100">
              <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center font-bold">3</div>
              <span>Automated Daily Reporting</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-12">
        <div className="w-full max-w-sm">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-gray-500 mb-8">Please login to your mechanic account.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Username</label>
              <input
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Password</label>
              <input
                required
                type="password"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <div className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100">{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400">
            &copy; 2025 SmartPark Rubavu. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

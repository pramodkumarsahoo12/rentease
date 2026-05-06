'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Login successful! Welcome back!');
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">Welcome Back</h2>
        {message && <div className="bg-blue-100 text-blue-700 p-3 rounded-lg mb-4 text-center">{message}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-gray-600 font-semibold">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-blue-500" required />
          </div>
          <div>
            <label className="text-gray-600 font-semibold">Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-blue-500" required />
          </div>
          <button type="submit" className="bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800">Login</button>
        </form>
        <p className="text-center text-gray-500 mt-4">Don't have an account? <Link href="/register" className="text-blue-600 font-semibold hover:underline">Register here</Link></p>
      </div>
    </div>
  );
}
'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '', address: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Registration successful! Please login.');
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">Create Account</h2>
        {message && <div className="bg-blue-100 text-blue-700 p-3 rounded-lg mb-4 text-center">{message}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-gray-600 font-semibold">Full Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-blue-500" required />
          </div>
          <div>
            <label className="text-gray-600 font-semibold">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-blue-500" required />
          </div>
          <div>
            <label className="text-gray-600 font-semibold">Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Create password" className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-blue-500" required />
          </div>
          <div>
            <label className="text-gray-600 font-semibold">Phone Number</label>
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter phone number" className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="text-gray-600 font-semibold">Delivery Address</label>
            <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Enter your address" className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-blue-500 h-20 resize-none" />
          </div>
          <button type="submit" className="bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800">Create Account</button>
        </form>
        <p className="text-center text-gray-500 mt-4">Already have an account? <Link href="/login" className="text-blue-600 font-semibold hover:underline">Login here</Link></p>
      </div>
    </div>
  );
}
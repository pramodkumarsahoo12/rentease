'use client';
import { useState } from 'react';
import Link from 'next/link';

const products = [
  { id: 1, name: 'King Size Bed', category: 'Furniture', subCategory: 'Bed', monthlyRent: 1500, securityDeposit: 3000, tenureOptions: [3, 6, 12], available: true },
  { id: 2, name: 'L-Shape Sofa', category: 'Furniture', subCategory: 'Sofa', monthlyRent: 1200, securityDeposit: 2400, tenureOptions: [3, 6, 12], available: true },
  { id: 3, name: 'Dining Table Set', category: 'Furniture', subCategory: 'Table', monthlyRent: 800, securityDeposit: 1600, tenureOptions: [3, 6, 12], available: true },
  { id: 4, name: 'Double Door Fridge', category: 'Appliances', subCategory: 'Fridge', monthlyRent: 1800, securityDeposit: 3600, tenureOptions: [3, 6, 12], available: true },
  { id: 5, name: 'Washing Machine', category: 'Appliances', subCategory: 'Washing Machine', monthlyRent: 1400, securityDeposit: 2800, tenureOptions: [3, 6, 12], available: true },
  { id: 6, name: '43 inch Smart TV', category: 'Appliances', subCategory: 'TV', monthlyRent: 1100, securityDeposit: 2200, tenureOptions: [3, 6, 12], available: true },
  { id: 7, name: 'Study Table', category: 'Furniture', subCategory: 'Table', monthlyRent: 500, securityDeposit: 1000, tenureOptions: [3, 6, 12], available: true },
  { id: 8, name: 'Air Conditioner', category: 'Appliances', subCategory: 'AC', monthlyRent: 2000, securityDeposit: 4000, tenureOptions: [3, 6, 12], available: true },
];

export default function Products() {
  const [filter, setFilter] = useState('All');
  const [cart, setCart] = useState([]);

  const filtered = filter === 'All' ? products : products.filter(p => p.category === filter);

  const addToCart = (product) => {
    if (!cart.find(c => c.id === product.id)) {
      setCart([...cart, product]);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50">
      <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">RentEase</Link>
        <div className="flex gap-4 items-center">
          <Link href="/cart" className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold">
            Cart ({cart.length})
          </Link>
          <Link href="/login" className="bg-blue-900 text-white px-4 py-2 rounded-lg font-semibold">Login</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold text-blue-800 mb-2">Our Products</h2>
        <p className="text-gray-500 mb-6">Browse and rent furniture and appliances</p>

        <div className="flex gap-4 mb-8">
          {['All', 'Furniture', 'Appliances'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-lg font-semibold ${
                filter === cat ? 'bg-blue-700 text-white' : 'bg-white text-blue-700 border border-blue-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow hover:shadow-md transition p-5">
              <div className="bg-blue-100 h-32 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">
                  {product.subCategory === 'Bed' ? '🛏️' :
                   product.subCategory === 'Sofa' ? '🛋️' :
                   product.subCategory === 'Fridge' ? '🧊' :
                   product.subCategory === 'TV' ? '📺' :
                   product.subCategory === 'Washing Machine' ? '🫧' :
                   product.subCategory === 'AC' ? '❄️' : '🪑'}
                </span>
              </div>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">{product.category}</span>
              <h3 className="text-lg font-bold text-gray-800 mt-2 mb-1">{product.name}</h3>
              <p className="text-blue-700 font-bold text-xl mb-1">Rs. {product.monthlyRent}/month</p>
              <p className="text-gray-500 text-sm mb-4">Deposit: Rs. {product.securityDeposit}</p>
              <button
                onClick={() => addToCart(product)}
                className={`w-full py-2 rounded-lg font-semibold ${
                  cart.find(c => c.id === product.id)
                    ? 'bg-gray-200 text-gray-600'
                    : 'bg-blue-700 text-white hover:bg-blue-800'
                }`}
              >
                {cart.find(c => c.id === product.id) ? 'Added to Cart' : 'Add to Cart'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
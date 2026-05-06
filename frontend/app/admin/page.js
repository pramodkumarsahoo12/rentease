'use client';
import { useState } from 'react';
import Link from 'next/link';

const stats = [
  { label: 'Total Users', value: '856' },
  { label: 'Active Rentals', value: '342' },
  { label: 'Products', value: '48' },
  { label: 'Revenue (MRR)', value: 'Rs. 4.2L' },
];

const products = [
  { id: 1, name: 'King Size Bed', category: 'Furniture', monthlyRent: 1500, available: true },
  { id: 2, name: 'Double Door Fridge', category: 'Appliances', monthlyRent: 1800, available: true },
  { id: 3, name: 'Washing Machine', category: 'Appliances', monthlyRent: 1400, available: false },
  { id: 4, name: 'L-Shape Sofa', category: 'Furniture', monthlyRent: 1200, available: true },
];

const orders = [
  { id: 1, user: 'Rahul Sharma', product: 'King Size Bed', rent: 1500, delivery: '2024-05-10', status: 'Active' },
  { id: 2, user: 'Priya Patel', product: 'Double Door Fridge', rent: 1800, delivery: '2024-05-12', status: 'Pending' },
  { id: 3, user: 'Amit Kumar', product: 'Washing Machine', rent: 1400, delivery: '2024-04-01', status: 'Returned' },
];

const maintenance = [
  { id: 1, user: 'Rahul Sharma', product: 'King Size Bed', issue: 'Bed frame is loose', status: 'Pending' },
  { id: 2, user: 'Priya Patel', product: 'Fridge', issue: 'Not cooling properly', status: 'Resolved' },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-800 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">RentEase Admin</h1>
        <Link href="/" className="bg-white text-blue-800 px-4 py-2 rounded-lg font-semibold">View Site</Link>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow text-center">
              <div className="text-2xl font-bold text-blue-700">{stat.value}</div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mb-6 flex-wrap">
          {['overview', 'products', 'orders', 'maintenance'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg font-semibold capitalize ${activeTab === tab ? 'bg-blue-700 text-white' : 'bg-white text-gray-600 hover:bg-blue-50'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold text-blue-700 mb-4">Platform Overview</h3>
            <div className="flex flex-col gap-3 text-gray-600">
              <p>✅ Platform is running smoothly</p>
              <p>✅ 48 products available for rent</p>
              <p>✅ 342 active rentals across India</p>
              <p>⚠️ 2 maintenance requests pending</p>
              <p>⚠️ 5 new orders awaiting approval</p>
              <p>📦 3 deliveries scheduled today</p>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <div className="p-4 flex justify-between items-center border-b">
              <h3 className="font-bold text-blue-700 text-lg">Product Inventory</h3>
              <button className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">Add Product</button>
            </div>
            <table className="w-full">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Product</th>
                  <th className="px-6 py-3 text-left">Category</th>
                  <th className="px-6 py-3 text-left">Monthly Rent</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">{product.name}</td>
                    <td className="px-6 py-4">{product.category}</td>
                    <td className="px-6 py-4">Rs. {product.monthlyRent}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${product.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {product.available ? 'Available' : 'Rented Out'}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">Edit</button>
                      <button className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <div className="p-4 border-b">
              <h3 className="font-bold text-blue-700 text-lg">Rental Orders</h3>
            </div>
            <table className="w-full">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">User</th>
                  <th className="px-6 py-3 text-left">Product</th>
                  <th className="px-6 py-3 text-left">Rent</th>
                  <th className="px-6 py-3 text-left">Delivery</th>
                  <th className="px-6 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">{order.user}</td>
                    <td className="px-6 py-4">{order.product}</td>
                    <td className="px-6 py-4">Rs. {order.rent}</td>
                    <td className="px-6 py-4">{order.delivery}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        order.status === 'Active' ? 'bg-green-100 text-green-700' :
                        order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-600'}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'maintenance' && (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <div className="p-4 border-b">
              <h3 className="font-bold text-blue-700 text-lg">Maintenance Requests</h3>
            </div>
            <table className="w-full">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">User</th>
                  <th className="px-6 py-3 text-left">Product</th>
                  <th className="px-6 py-3 text-left">Issue</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {maintenance.map(req => (
                  <tr key={req.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">{req.user}</td>
                    <td className="px-6 py-4">{req.product}</td>
                    <td className="px-6 py-4">{req.issue}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${req.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm">Resolve</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
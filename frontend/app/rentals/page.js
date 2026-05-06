'use client';
import { useState } from 'react';
import Link from 'next/link';

const myRentals = [
  { id: 1, name: 'King Size Bed', category: 'Furniture', monthlyRent: 1500, tenure: 6, deliveryDate: '2024-05-10', status: 'Active' },
  { id: 2, name: 'Double Door Fridge', category: 'Appliances', monthlyRent: 1800, tenure: 6, deliveryDate: '2024-05-10', status: 'Active' },
  { id: 3, name: 'Washing Machine', category: 'Appliances', monthlyRent: 1400, tenure: 3, deliveryDate: '2024-03-01', status: 'Returned' },
];

export default function Rentals() {
  const [activeTab, setActiveTab] = useState('Active');
  const [maintenance, setMaintenance] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filtered = myRentals.filter(r => r.status === activeTab);

  return (
    <div className="min-h-screen bg-blue-50">
      <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">RentEase</Link>
        <Link href="/products" className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold">Browse More</Link>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold text-blue-800 mb-6">My Rentals</h2>

        <div className="flex gap-4 mb-6">
          {['Active', 'Returned'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold ${activeTab === tab ? 'bg-blue-700 text-white' : 'bg-white text-blue-700 border border-blue-700'}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4 mb-8">
          {filtered.map(rental => (
            <div key={rental.id} className="bg-white p-6 rounded-xl shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{rental.name}</h3>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{rental.category}</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${rental.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  {rental.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-4 text-sm text-gray-600">
                <div><span className="font-semibold">Monthly Rent:</span> Rs. {rental.monthlyRent}</div>
                <div><span className="font-semibold">Tenure:</span> {rental.tenure} months</div>
                <div><span className="font-semibold">Delivery:</span> {rental.deliveryDate}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold text-blue-700 mb-4">Request Maintenance</h3>
          {submitted ? (
            <p className="text-green-600 font-semibold">Request submitted successfully!</p>
          ) : (
            <div className="flex flex-col gap-4">
              <textarea value={maintenance} onChange={(e) => setMaintenance(e.target.value)} placeholder="Describe the issue..." className="w-full border border-gray-300 rounded-lg px-4 py-3 h-24 resize-none focus:outline-none focus:border-blue-500" />
              <button onClick={() => { if(maintenance) setSubmitted(true); }} className="bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800">Submit Request</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
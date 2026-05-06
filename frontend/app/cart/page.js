'use client';
import { useState } from 'react';
import Link from 'next/link';

const cartItems = [
  { id: 1, name: 'King Size Bed', category: 'Furniture', monthlyRent: 1500, securityDeposit: 3000, tenure: 6 },
  { id: 2, name: 'Double Door Fridge', category: 'Appliances', monthlyRent: 1800, securityDeposit: 3600, tenure: 6 },
];

export default function Cart() {
  const [items, setItems] = useState(cartItems);
  const [address, setAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [ordered, setOrdered] = useState(false);

  const removeItem = (id) => setItems(items.filter(i => i.id !== id));
  const totalRent = items.reduce((sum, i) => sum + i.monthlyRent, 0);
  const totalDeposit = items.reduce((sum, i) => sum + i.securityDeposit, 0);

  const handleOrder = () => {
    if (address && deliveryDate) setOrdered(true);
  };

  if (ordered) return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow text-center">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-3xl font-bold text-blue-700 mb-2">Order Placed!</h2>
        <p className="text-gray-500 mb-6">Your rental order has been placed successfully!</p>
        <Link href="/rentals" className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold">View My Rentals</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-blue-50">
      <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">RentEase</Link>
        <Link href="/products" className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold">Back to Products</Link>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold text-blue-800 mb-6">Your Cart</h2>

        {items.length === 0 ? (
          <div className="bg-white p-10 rounded-xl shadow text-center">
            <p className="text-gray-500 text-xl mb-4">Your cart is empty!</p>
            <Link href="/products" className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-4">
              {items.map(item => (
                <div key={item.id} className="bg-white p-5 rounded-xl shadow">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">{item.name}</h3>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{item.category}</span>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-red-500 font-semibold text-sm hover:underline">Remove</button>
                  </div>
                  <p className="text-blue-700 font-bold">Rs. {item.monthlyRent}/month</p>
                  <p className="text-gray-500 text-sm">Deposit: Rs. {item.securityDeposit}</p>
                  <p className="text-gray-500 text-sm">Tenure: {item.tenure} months</p>
                </div>
              ))}

              <div className="bg-blue-700 text-white p-5 rounded-xl">
                <h3 className="font-bold text-lg mb-3">Order Summary</h3>
                <div className="flex justify-between mb-2">
                  <span>Monthly Rent</span>
                  <span>Rs. {totalRent}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Security Deposit</span>
                  <span>Rs. {totalDeposit}</span>
                </div>
                <div className="border-t border-blue-500 pt-2 flex justify-between font-bold text-lg">
                  <span>Total Due Now</span>
                  <span>Rs. {totalRent + totalDeposit}</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow h-fit">
              <h3 className="font-bold text-blue-700 text-xl mb-4">Delivery Details</h3>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-gray-600 font-semibold">Delivery Address</label>
                  <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter delivery address" className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 h-24 resize-none focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="text-gray-600 font-semibold">Delivery Date</label>
                  <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-blue-500" />
                </div>
                <button onClick={handleOrder} className="bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800">Place Order</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}